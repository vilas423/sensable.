import React, { useState, useCallback, useRef, useEffect } from 'react';
import { analyzeScene } from '../services/geminiService';
import { AnalysisResponse, AccessibilityTag } from '../types';
import { SAMPLE_IMAGE_URL, SAMPLE_TAGS } from '../constants';
// Fix: Import VisionIcon to resolve the 'Cannot find name' error.
import { UploadIcon, SoundOnIcon, VisionIcon } from './icons';
import LoadingSpinner from './LoadingSpinner';

const HapticDisplay = ({ objects }: { objects: AnalysisResponse['objects'] }) => {
    const typeStyles = {
        obstacle: 'bg-red-500 border-red-700',
        interactive: 'bg-blue-500 border-blue-700',
        pathway: 'bg-green-500 border-green-700',
        person: 'bg-yellow-500 border-yellow-700',
        other: 'bg-gray-500 border-gray-700',
    };

    return (
        <div className="space-y-3">
            <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200">Haptic Feedback Simulation</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {objects.map((obj, index) => (
                    <div key={index} className="bg-white dark:bg-gray-700 p-3 rounded-lg shadow-sm border-l-4 border-brand-primary transition-transform hover:scale-105">
                        <div className="flex items-center gap-3">
                            <span className={`flex-shrink-0 w-4 h-4 rounded-full ${typeStyles[obj.type] || typeStyles.other} animate-pulse-fast`}></span>
                            <div>
                                <p className="font-bold text-gray-900 dark:text-white">{obj.name}</p>
                                <p className="text-sm text-gray-600 dark:text-gray-300">{obj.description}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

const AccessibilityTagsDisplay = ({ tags }: { tags: AccessibilityTag[] }) => (
    <>
        {tags.map(tag => {
            const tagStyles = {
                info: 'bg-blue-500 text-white',
                warning: 'bg-yellow-500 text-black',
                sound: 'bg-purple-500 text-white',
            };
            return (
                <div
                    key={tag.id}
                    className={`absolute px-3 py-1 text-sm font-semibold rounded-full shadow-lg ${tagStyles[tag.type]} animate-fade-in`}
                    style={{ left: `${tag.position.x}%`, top: `${tag.position.y}%`, transform: 'translate(-50%, -50%)' }}
                    title={tag.text}
                >
                    {tag.text}
                </div>
            );
        })}
    </>
);

const SceneAnalyzer: React.FC = () => {
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [imageUrl, setImageUrl] = useState<string>(SAMPLE_IMAGE_URL);
    const [analysis, setAnalysis] = useState<AnalysisResponse | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            setImageFile(file);
            setImageUrl(URL.createObjectURL(file));
            setAnalysis(null);
            setError(null);
        }
    };
    
    // Fix: Refactored to correctly handle async operations with FileReader.
    // This resolves issues with error handling and loading state management.
    const handleAnalyzeClick = useCallback(() => {
        if (!imageFile) {
          setError("Please select an image file first.");
          return;
        }
        setIsLoading(true);
        setError(null);
        setAnalysis(null);
  
        const reader = new FileReader();
        reader.readAsDataURL(imageFile);
        
        reader.onloadend = async () => {
          try {
            if (typeof reader.result !== 'string') {
              throw new Error("Failed to read file as a data URL.");
            }
            const base64String = reader.result.split(',')[1];
            const result = await analyzeScene(base64String, imageFile.type);
            setAnalysis(result);
          } catch (e: any) {
            setError(e.message || "An unknown error occurred.");
          } finally {
            setIsLoading(false);
          }
        };
  
        reader.onerror = () => {
          setError("Failed to read the file.");
          setIsLoading(false);
        };
      }, [imageFile]);
    
    useEffect(() => {
        // Automatically trigger analysis if an image is selected
        if (imageFile) {
            handleAnalyzeClick();
        }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [imageFile]);


    const speak = (text: string) => {
        if ('speechSynthesis' in window) {
            const utterance = new SpeechSynthesisUtterance(text);
            window.speechSynthesis.speak(utterance);
        } else {
            alert('Text-to-speech is not supported in your browser.');
        }
    };

    return (
        <div className="space-y-6 animate-fade-in">
            <div className="bg-white dark:bg-dark-card p-6 rounded-xl shadow-lg">
                <div className="flex flex-col sm:flex-row items-center gap-4">
                    <input type="file" accept="image/*" onChange={handleFileChange} ref={fileInputRef} className="hidden" />
                    <button onClick={() => fileInputRef.current?.click()} className="w-full sm:w-auto flex-shrink-0 bg-brand-primary hover:bg-opacity-90 text-white font-bold py-3 px-6 rounded-lg flex items-center justify-center gap-2 transition-transform hover:scale-105">
                        <UploadIcon className="w-6 h-6" />
                        Upload Scene
                    </button>
                    <div className="text-center sm:text-left">
                        <p className="text-gray-600 dark:text-gray-300">Upload an image of your surroundings to get an AI-powered description and analysis.</p>
                        <p className="text-sm text-gray-400 dark:text-gray-500">{imageFile ? imageFile.name : "Using sample image."}</p>
                    </div>
                </div>
            </div>

            {error && <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg relative" role="alert">{error}</div>}

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white dark:bg-dark-card p-4 rounded-xl shadow-lg">
                    <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-gray-200">Visual Scene</h2>
                    <div className="relative w-full aspect-video rounded-lg overflow-hidden bg-gray-200 dark:bg-gray-700">
                        {imageUrl ? <img src={imageUrl} alt="Scene to be analyzed" className="w-full h-full object-cover" /> : <div className="flex items-center justify-center h-full text-gray-500">No image selected</div>}
                        {!imageFile && <AccessibilityTagsDisplay tags={SAMPLE_TAGS} />}
                    </div>
                </div>
                <div className="bg-white dark:bg-dark-card p-6 rounded-xl shadow-lg flex flex-col justify-center">
                    {isLoading ? (
                        <LoadingSpinner />
                    ) : analysis ? (
                        <div className="space-y-6 animate-fade-in">
                            <div>
                                <div className="flex items-center justify-between mb-2">
                                    <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200">Scene Narration</h3>
                                    <button onClick={() => speak(analysis.description)} className="flex items-center gap-1 text-brand-primary hover:underline" aria-label="Read description aloud">
                                        <SoundOnIcon className="w-5 h-5" />
                                        <span>Read Aloud</span>
                                    </button>
                                </div>
                                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">{analysis.description}</p>
                            </div>
                            <hr className="border-gray-200 dark:border-gray-600"/>
                            <HapticDisplay objects={analysis.objects} />
                        </div>
                    ) : (
                        <div className="text-center text-gray-500 dark:text-gray-400">
                            <VisionIcon className="w-16 h-16 mx-auto mb-4 text-gray-400" />
                            <h3 className="text-xl font-semibold">Awaiting Analysis</h3>
                            <p>Upload an image to begin the analysis.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default SceneAnalyzer;