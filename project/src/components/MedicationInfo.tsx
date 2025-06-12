import { AlertCircle } from 'lucide-react';
import type { Medication } from '../types';

const SAMPLE_MEDICATIONS: Medication[] = [
  {
    name: "Ibuprofen",
    type: "otc",
    usage: "Take with food every 4-6 hours as needed",
    sideEffects: ["Upset stomach", "Heartburn", "Dizziness"],
    warnings: ["Do not use if allergic to NSAIDs", "Consult doctor if pregnant"]
  }
];

export default function MedicationInfo() {
  return (
    <div className="p-4">
      <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-4">
        <div className="flex items-center">
          <AlertCircle className="w-5 h-5 text-yellow-400 mr-2" />
          <p className="text-sm text-yellow-700">
            Always consult with a healthcare professional before taking any medication
          </p>
        </div>
      </div>
      
      <div className="space-y-4">
        {SAMPLE_MEDICATIONS.map((med) => (
          <div key={med.name} className="border rounded-lg p-4">
            <h3 className="font-semibold text-lg">{med.name}</h3>
            <span className="inline-block px-2 py-1 text-xs rounded-full bg-blue-100 text-blue-800 uppercase">
              {med.type === 'otc' ? 'Over the Counter' : 'Prescription'}
            </span>
            
            <div className="mt-3">
              <h4 className="font-medium">Usage:</h4>
              <p className="text-gray-600">{med.usage}</p>
            </div>

            <div className="mt-3">
              <h4 className="font-medium">Side Effects:</h4>
              <ul className="list-disc list-inside text-gray-600">
                {med.sideEffects.map((effect, i) => (
                  <li key={i}>{effect}</li>
                ))}
              </ul>
            </div>

            <div className="mt-3">
              <h4 className="font-medium">Warnings:</h4>
              <ul className="list-disc list-inside text-gray-600">
                {med.warnings.map((warning, i) => (
                  <li key={i}>{warning}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}