import React, { useState } from 'react';

export default function ArraySimulation() {
  const [array, setArray] = useState<number[]>([1, 2, 3, 4, 5]);
  const [newValue, setNewValue] = useState('');
  const [insertIndex, setInsertIndex] = useState('');

  const handleInsert = () => {
    if (newValue && insertIndex !== '') {
      const index = parseInt(insertIndex);
      const value = parseInt(newValue);
      if (index >= 0 && index <= array.length) {
        const newArray = [...array];
        newArray.splice(index, 0, value);
        setArray(newArray);
        setNewValue('');
        setInsertIndex('');
      }
    }
  };

  const handleDelete = (index: number) => {
    const newArray = array.filter((_, i) => i !== index);
    setArray(newArray);
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold mb-6">Array Operations Simulation</h1>
        
        {/* Controls */}
        <div className="mb-8 flex flex-wrap gap-4">
          <div className="flex gap-2">
            <input
              type="number"
              value={newValue}
              onChange={(e) => setNewValue(e.target.value)}
              placeholder="Value"
              className="w-24 px-3 py-2 border rounded-lg"
            />
            <input
              type="number"
              value={insertIndex}
              onChange={(e) => setInsertIndex(e.target.value)}
              placeholder="Index"
              className="w-24 px-3 py-2 border rounded-lg"
            />
            <button
              onClick={handleInsert}
              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
            >
              Insert
            </button>
          </div>
        </div>

        {/* Array Visualization */}
        <div className="flex flex-wrap gap-4 mb-8">
          {array.map((value, index) => (
            <div
              key={index}
              className="relative group w-16 h-16 flex items-center justify-center bg-white border-2 border-green-500 rounded-lg"
            >
              <span className="text-xl font-bold">{value}</span>
              <button
                onClick={() => handleDelete(index)}
                className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full 
                  opacity-0 group-hover:opacity-100 transition-opacity"
              >
                ×
              </button>
              <span className="absolute -bottom-6 text-sm text-gray-500">
                {index}
              </span>
            </div>
          ))}
        </div>

        {/* Instructions */}
        <div className="bg-gray-50 p-4 rounded-lg">
          <h3 className="font-semibold mb-2">Instructions:</h3>
          <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
            <li>Enter a value and index to insert a new element</li>
            <li>Hover over an element and click × to delete it</li>
            <li>Observe how array indices update after each operation</li>
          </ul>
        </div>
      </div>
    </div>
  );
} 