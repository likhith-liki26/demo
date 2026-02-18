// We use globals from CDN to avoid build issues with tfjs-tflite
declare global {
    interface Window {
        tf: any;
        tflite: any;
    }
}

// Breed mapping (ensure this matches the native app's mapping or model's actual classes)
const BREED_MAPPING: Record<number, string> = {
    345: 'Ox',
    351: 'Harayana', // Hartebeest -> mapped as Harayana
    352: 'Ongole',  // Oryx -> mapped as Ongole
    353: 'Kankrej', // Ibex -> mapped as Kankrej
    259: 'Pomeranian' // For testing
};

// Define the input shape for MobileNet V2 (usually 224x224)
const INPUT_WIDTH = 224;
const INPUT_HEIGHT = 224;

let model: any = null;

export const loadModel = async (): Promise<any | null> => {
    try {
        console.log('Loading TFLite model...');
        // Access via window global
        if (!window.tflite) {
            console.error('TensorFlow TFLite script not loaded');
            return null;
        }

        // Load the model from the public folder
        // Note: CDN version might expect path differently, but usually relative to root
        model = await window.tflite.loadTFLiteModel('./mobilenet_v2.tflite');
        console.log('Model loaded successfully');
        return model;
    } catch (error) {
        console.error('Error loading model:', error);
        return null;
    }
};

export const runInference = async (
    imageElement: HTMLImageElement | HTMLVideoElement | HTMLCanvasElement
): Promise<{ breed: string; confidence: number } | null> => {
    if (!model) {
        console.warn('Model not loaded');
        return null;
    }

    if (!window.tf) {
        console.error('TensorFlow script not loaded');
        return null;
    }

    try {
        const probabilities = window.tf.tidy(() => {
            let tensor = window.tf.browser.fromPixels(imageElement);

            // Resize to 224x224
            tensor = window.tf.image.resizeBilinear(tensor, [INPUT_HEIGHT, INPUT_WIDTH]);

            // Expand dims to get [1, 224, 224, 3]
            const input = tensor.expandDims(0);

            // Normalize if required (MobileNetV2 usually expects [-1, 1])
            // (pixel - 127.5) / 127.5
            const normalized = input.toFloat().div(127.5).sub(1);

            // Run inference
            // tflite.run returns a tensor or array of tensors depending on model outputs
            // We cast to any or unknown first because the types might mismatch slightly betweent tfjs variants
            // Also cast input to any to avoid NamedTensorMap mismatch
            const output = model.predict(normalized);

            // If output is an array (multi-output model), take the first one
            const outputTensor = Array.isArray(output) ? output[0] : output;

            if (!outputTensor) return null;

            // Get the data
            return outputTensor.dataSync();
        });

        if (!probabilities) return null;

        // Find max probability
        let maxConfidence = 0;
        let maxIndex = -1;

        for (let i = 0; i < probabilities.length; i++) {
            if (probabilities[i] > maxConfidence) {
                maxConfidence = probabilities[i];
                maxIndex = i;
            }
        }

        const breedName = BREED_MAPPING[maxIndex] || 'Unknown Breed';

        if (maxConfidence > 0.4) {
            return {
                breed: breedName,
                confidence: maxConfidence
            };
        }

        return null;

    } catch (error) {
        console.error('Inference error:', error);
        return null;
    }
};
