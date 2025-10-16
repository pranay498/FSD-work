import React, { useState } from "react";
import { tutorials } from "../Tutorials";

const Main = () => {
  const [selectedTutorial, setSelectedTutorial] = useState(null);

  return (
    <div className="bg-gray-50 flex flex-col items-center py-10 px-4">
      <h1 className="text-4xl font-bold text-blue-600 mb-6">React Tutorials</h1>

      {/* Tutorial Tiles */}
      <div className="flex flex-wrap justify-center gap-4 mb-8">
        {tutorials.map((tutorial) => {
          const isSelected = selectedTutorial?.id === tutorial.id;

          const buttonStyle = isSelected
            ? "px-6 py-3 rounded-2xl bg-blue-600 text-white font-semibold shadow-md"
            : "px-6 py-3 rounded-2xl bg-gray-200 text-gray-800 font-semibold hover:bg-blue-500 hover:text-white";

          return (
            <button
              key={tutorial.id}
              onClick={() => setSelectedTutorial(tutorial)}
              className={buttonStyle}
            >
              {tutorial.title}
            </button>
          );
        })}
      </div>

      {/* Tutorial Content */}
      {selectedTutorial && (
        <div className="bg-white p-6 rounded-2xl shadow-md w-full max-w-3xl text-center">
          <h2 className="text-2xl font-semibold text-gray-800 mb-3">
            {selectedTutorial.title}
          </h2>
          <p className="text-gray-600 mb-4">{selectedTutorial.description}</p>
          <pre className="bg-gray-100 p-3 rounded-md text-sm text-center overflow-x-auto">
            {selectedTutorial.content}
          </pre>
        </div>
      )}
    </div>
  );
};

export default Main;
