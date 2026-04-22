import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Confetti from 'react-confetti';
import ButtonPrimary from '../../AutismAppComponents/ButtonPrimary';

const Videos = () => {

    const videosData = [
        { id: 1, title: 'Action 1: Jumping', videoUrl: 'https://www.youtube.com/embed/KZdipcMG_cU' },
        { id: 2, title: 'Action 2: Clapping', videoUrl: 'https://www.youtube.com/embed/KZdipcMG_cU' },
        { id: 3, title: 'Action 3: Running', videoUrl: 'https://www.youtube.com/embed/g7mQGSx5lwY' },
        { id: 4, title: 'Action 4: Dancing', videoUrl: 'https://www.youtube.com/embed/CuhUZM62vjY' },
        { id: 5, title: 'Action 5: Singing', videoUrl: 'https://www.youtube.com/embed/zEk48QQSPo4' },
        { id: 6, title: 'Action 6: Painting', videoUrl: 'https://www.youtube.com/embed/iNrVIIy0zLE' },
        { id: 7, title: 'Action 7: Swimming', videoUrl: 'https://www.youtube.com/embed/clcTxWp9MHc' },
        { id: 8, title: 'Action 8: Cycling', videoUrl: 'https://www.youtube.com/embed/Egsmiz_Y2OM' },
        { id: 9, title: 'Action 9: Reading', videoUrl: 'https://www.youtube.com/embed/XU3PsRNNypc' },
        { id: 10, title: 'Action 10: Writing', videoUrl: 'https://www.youtube.com/embed/glkQwKA5_PU' },
    ];

    const [currentVideoIndex, setCurrentVideoIndex] = useState(0);
    const [courseCompleted, setCourseCompleted] = useState(false);
    const [showCompletionPopup, setShowCompletionPopup] = useState(false);

    const handleNextVideo = () => {
        if (currentVideoIndex < videosData.length - 1) {
            setCurrentVideoIndex(prev => prev + 1);
        } else {
            setCourseCompleted(true);
        }
    };

    const handlePreviousVideo = () => {
        if (currentVideoIndex > 0) {
            setCurrentVideoIndex(prev => prev - 1);
        }
    };

    const handleMarkCompleted = () => {
        if (currentVideoIndex === videosData.length - 1) {
            setShowCompletionPopup(true);
        }
    };

    const currentVideo = videosData[currentVideoIndex];

    return (
        <div className="bg-gradient-to-r from-[#07f76b87] to-[#12e0b7ad] min-h-screen">

            <div className="max-w-2xl mx-auto py-8">

                {/* TITLE */}
                <h1 className="text-4xl font-bold text-gray-900 text-center">
                    {currentVideo.title}
                </h1>

                {/* VIDEO */}
                <div className="mt-6">
                    <iframe
                        src={currentVideo.videoUrl}
                        title={currentVideo.title}
                        className="w-full h-[400px] rounded-lg"
                        allowFullScreen
                    />
                </div>

                {/* BUTTONS */}
                <div className="mt-6 flex justify-between">
                    <button
                        onClick={handlePreviousVideo}
                        disabled={currentVideoIndex === 0}
                        className="bg-blue-600 text-white px-4 py-2 rounded"
                    >
                        Previous
                    </button>

                    <button
                        onClick={handleNextVideo}
                        className="bg-blue-600 text-white px-4 py-2 rounded"
                    >
                        Next
                    </button>
                </div>

                {/* PROGRESS */}
                <div className="mt-6 text-center">
                    {!courseCompleted ? (
                        <div>
                            <div className="w-full bg-gray-300 rounded-full h-3">
                                <div
                                    className="bg-blue-500 h-3 rounded-full"
                                    style={{
                                        width: `${((currentVideoIndex + 1) / videosData.length) * 100}%`
                                    }}
                                ></div>
                            </div>

                            <p className="mt-2">
                                {Math.round(((currentVideoIndex + 1) / videosData.length) * 100)}% Complete
                            </p>
                        </div>
                    ) : (
                        <Link
                            to="/course-completed"
                            className="bg-green-600 text-white px-4 py-2 rounded"
                        >
                            Complete Course
                        </Link>
                    )}
                </div>

                {/* ACTION BUTTONS */}
                {!courseCompleted && (
                    <div className="mt-6 text-center">

                        <button
                            onClick={handleMarkCompleted}
                            className="bg-purple-600 text-white px-4 py-2 rounded"
                        >
                            Mark as Completed
                        </button>

                        <div className="flex justify-center gap-4 mt-6">
                            <Link to="/child">
                                <ButtonPrimary text="Home" />
                            </Link>

                            <Link to="/games">
                                <ButtonPrimary text="Games" />
                            </Link>

                            <Link to="/puzzles">
                                <ButtonPrimary text="Puzzles" />
                            </Link>
                        </div>

                    </div>
                )}

            </div>

            {/* POPUP */}
            {showCompletionPopup && (
                <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
                    <div className="bg-white p-6 rounded-lg text-center">

                        <h2 className="text-2xl font-bold">
                            🎉 Course Completed!
                        </h2>

                        <Confetti
                            width={window.innerWidth}
                            height={window.innerHeight}
                        />

                        <p className="mt-3">
                            You successfully completed the course!
                        </p>

                        <Link
                            to="/course-completed"
                            className="mt-4 inline-block bg-blue-600 text-white px-4 py-2 rounded"
                        >
                            Close
                        </Link>

                    </div>
                </div>
            )}

        </div>
    );
};

export default Videos;