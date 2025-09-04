import React, { useState, useRef, useEffect } from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

interface DataPoint {
  x: number;
  y: number;
}

export default function GraphSimulation() {
  const [points, setPoints] = useState<DataPoint[]>([]);
  const [xInput, setXInput] = useState('');
  const [yInput, setYInput] = useState('');
  const [graphTitle, setGraphTitle] = useState('My Graph');
  const [xLabel, setXLabel] = useState('Time');
  const [yLabel, setYLabel] = useState('Value');

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top' as const,
      },
      title: {
        display: true,
        text: graphTitle,
      },
    },
    scales: {
      x: {
        title: {
          display: true,
          text: xLabel,
        },
        ticks: {
          maxTicksLimit: 10,
        },
      },
      y: {
        title: {
          display: true,
          text: yLabel,
        },
        ticks: {
          maxTicksLimit: 10,
        },
      },
    },
  };

  const chartData = {
    datasets: [
      {
        label: 'Data Points',
        data: points,
        borderColor: 'rgb(34, 197, 94)',
        backgroundColor: 'rgba(34, 197, 94, 0.5)',
        tension: 0.3,
      },
    ],
  };

  const handleAddPoint = () => {
    const x = parseFloat(xInput);
    const y = parseFloat(yInput);
    
    if (!isNaN(x) && !isNaN(y)) {
      setPoints(prev => [...prev, { x, y }].sort((a, b) => a.x - b.x));
      setXInput('');
      setYInput('');
    }
  };

  const handleClearPoints = () => {
    setPoints([]);
  };

  const handleGenerateRandomData = () => {
    const randomPoints: DataPoint[] = [];
    for (let i = 0; i < 10; i++) {
      randomPoints.push({
        x: i,
        y: Math.random() * 100,
      });
    }
    setPoints(randomPoints);
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-2xl font-bold mb-6">Graph Plotter</h1>

        {/* Controls */}
        <div className="mb-8 space-y-4">
          {/* Graph Settings */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <input
              type="text"
              value={graphTitle}
              onChange={(e) => setGraphTitle(e.target.value)}
              placeholder="Graph Title"
              className="px-4 py-2 border rounded-lg"
            />
            <input
              type="text"
              value={xLabel}
              onChange={(e) => setXLabel(e.target.value)}
              placeholder="X-Axis Label"
              className="px-4 py-2 border rounded-lg"
            />
            <input
              type="text"
              value={yLabel}
              onChange={(e) => setYLabel(e.target.value)}
              placeholder="Y-Axis Label"
              className="px-4 py-2 border rounded-lg"
            />
          </div>

          {/* Point Input */}
          <div className="flex flex-wrap gap-4">
            <input
              type="number"
              value={xInput}
              onChange={(e) => setXInput(e.target.value)}
              placeholder="X Value"
              className="px-4 py-2 border rounded-lg w-32"
            />
            <input
              type="number"
              value={yInput}
              onChange={(e) => setYInput(e.target.value)}
              placeholder="Y Value"
              className="px-4 py-2 border rounded-lg w-32"
            />
            <button
              onClick={handleAddPoint}
              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
            >
              Add Point
            </button>
            <button
              onClick={handleClearPoints}
              className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700"
            >
              Clear All
            </button>
            <button
              onClick={handleGenerateRandomData}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              Generate Random Data
            </button>
          </div>
        </div>

        {/* Graph Display */}
        <div className="bg-white rounded-xl shadow-sm p-4 mb-8" style={{ height: '500px' }}>
          <Line options={chartOptions} data={chartData} />
        </div>

        {/* Data Table */}
        <div className="bg-white rounded-xl shadow-sm p-4 mb-8">
          <h3 className="font-semibold mb-4">Data Points</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50">
                  <th className="px-4 py-2 text-left">X Value</th>
                  <th className="px-4 py-2 text-left">Y Value</th>
                </tr>
              </thead>
              <tbody>
                {points.map((point, index) => (
                  <tr key={index} className="border-t">
                    <td className="px-4 py-2">{point.x}</td>
                    <td className="px-4 py-2">{point.y}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Instructions */}
        <div className="bg-gray-50 p-4 rounded-lg">
          <h3 className="font-semibold mb-2">How to use:</h3>
          <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
            <li>Enter X and Y values to add points to the graph</li>
            <li>Customize the graph title and axis labels</li>
            <li>Use "Generate Random Data" for sample data</li>
            <li>View all data points in the table below the graph</li>
            <li>Clear all points to start over</li>
          </ul>
        </div>
      </div>
    </div>
  );
} 