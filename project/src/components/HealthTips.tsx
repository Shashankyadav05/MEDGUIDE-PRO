import { BookOpen } from 'lucide-react';
import type { HealthTip } from '../types';

const SAMPLE_TIPS: HealthTip[] = [
  {
    id: '1',
    title: 'The Importance of Staying Hydrated',
    content: 'Drinking enough water is crucial for maintaining good health. Learn about the benefits and tips to stay hydrated throughout the day.',
    category: 'General Wellness',
    imageUrl: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?auto=format&fit=crop&q=80&w=800',
    publishedAt: new Date('2024-03-14')
  },
  {
    id: '2',
    title: 'Simple Exercises for Better Posture',
    content: 'Maintain good posture with these easy-to-follow exercises that you can do at home or work.',
    category: 'Exercise',
    imageUrl: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800',
    publishedAt: new Date('2024-03-13')
  }
];

export default function HealthTips() {
  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
        <BookOpen className="w-6 h-6" />
        Health Tips & Articles
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {SAMPLE_TIPS.map((tip) => (
          <article key={tip.id} className="bg-white rounded-lg shadow-md overflow-hidden">
            {tip.imageUrl && (
              <img
                src={tip.imageUrl}
                alt={tip.title}
                className="w-full h-48 object-cover"
              />
            )}
            <div className="p-4">
              <span className="inline-block px-2 py-1 text-xs font-semibold text-blue-600 bg-blue-100 rounded-full">
                {tip.category}
              </span>
              <h3 className="mt-2 text-xl font-semibold">{tip.title}</h3>
              <p className="mt-2 text-gray-600">{tip.content}</p>
              <div className="mt-4 flex items-center justify-between">
                <time className="text-sm text-gray-500">
                  {tip.publishedAt.toLocaleDateString()}
                </time>
                <button className="text-blue-500 hover:text-blue-600 text-sm font-medium">
                  Read More →
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}