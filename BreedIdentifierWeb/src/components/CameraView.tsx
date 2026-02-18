import React, { useEffect, useRef, useState } from 'react';
import { RefreshCw } from 'lucide-react';
import * as tfliteService from '../services/tfliteService';

const CameraView: React.FC = () => {
    const videoRef = useRef<HTMLVideoElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [prediction, setPrediction] = useState<{ breed: string; confidence: number } | null>(null);
    const [isModelLoaded, setIsModelLoaded] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        let isMounted = true;

        const init = async () => {
            try {
                // Wait for scripts to load if they are lazy loaded, or just check
                // In a real app we might want to poll for window.tflite
                if (!window.tflite) {
                    console.log('Waiting for TFLite to load...');
                    await new Promise(resolve => setTimeout(resolve, 1000));
                }

                await tfliteService.loadModel();
                if (isMounted) {
                    setIsModelLoaded(true);
                    startCamera();
                }
            } catch (err) {
                if (isMounted) {
                    setError('Failed to load model or camera');
                    console.error(err);
                }
            }
        };
        init();

        return () => {
            isMounted = false;
        };
    }, []);

    const startCamera = async () => {
        if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
            try {
                const stream = await navigator.mediaDevices.getUserMedia({
                    video: { facingMode: 'environment' }
                });
                if (videoRef.current) {
                    videoRef.current.srcObject = stream;
                    videoRef.current.play();
                    requestAnimationFrame(predictLoop);
                }
            } catch (err) {
                setError('Camera permission denied');
                console.error(err);
            }
        }
    };

    const predictLoop = async () => {
        if (videoRef.current && isModelLoaded) {
            // Check if video is ready
            if (videoRef.current.readyState === 4) {
                const result = await tfliteService.runInference(videoRef.current);
                if (result) {
                    setPrediction(result);
                }
            }
            requestAnimationFrame(predictLoop);
        }
    };

    return (
        <div className="camera-container">
            {error && <div className="error-message">{error}</div>}

            <video
                ref={videoRef}
                className="camera-feed"
                playsInline
                muted
                autoPlay
            />

            <canvas ref={canvasRef} style={{ display: 'none' }} />

            <div className="overlay">
                {!isModelLoaded && <div className="loading">Loading AI Model...</div>}

                {prediction && (
                    <div className="prediction-card">
                        <h2 className="breed-name">{prediction.breed}</h2>
                        <div className="confidence-bar">
                            <div
                                className="confidence-fill"
                                style={{ width: `${prediction.confidence * 100}%` }}
                            />
                        </div>
                        <p className="confidence-text">
                            {(prediction.confidence * 100).toFixed(1)}% Confidence
                        </p>
                    </div>
                )}
            </div>

            <button className="scan-btn" onClick={() => setPrediction(null)}>
                <RefreshCw size={24} />
                <span>Reset</span>
            </button>
        </div>
    );
};

export default CameraView;
