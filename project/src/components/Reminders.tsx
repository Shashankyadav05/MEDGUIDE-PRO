import React, { useState } from 'react';
import { Bell, Calendar, Clock, Plus, Pill } from 'lucide-react';
import type { Reminder } from '../types';
import { REMINDER_TYPES } from '../config/constants';

export default function Reminders() {
  const [reminders, setReminders] = useState<Reminder[]>([]);
  const [showForm, setShowForm] = useState(false);

  const handleAddReminder = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    const newReminder: Reminder = {
      id: Date.now().toString(),
      userId: 'current-user', // Replace with actual user ID
      title: formData.get('title') as string,
      description: formData.get('description') as string,
      datetime: new Date(formData.get('datetime') as string),
      type: formData.get('type') as Reminder['type'],
      status: 'pending'
    };

    setReminders([...reminders, newReminder]);
    setShowForm(false);
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <Bell className="w-6 h-6" />
          Health Reminders
        </h2>
        <button
          onClick={() => setShowForm(true)}
          className="flex items-center gap-2 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
        >
          <Plus className="w-4 h-4" />
          Add Reminder
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleAddReminder} className="mb-8 bg-white p-4 rounded-lg shadow">
          <div className="space-y-4">
            <div>
              <label htmlFor="title" className="block text-sm font-medium text-gray-700">
                Title
              </label>
              <input
                type="text"
                id="title"
                name="title"
                required
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
              />
            </div>

            <div>
              <label htmlFor="type" className="block text-sm font-medium text-gray-700">
                Type
              </label>
              <select
                id="type"
                name="type"
                required
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
              >
                <option value={REMINDER_TYPES.MEDICATION}>Medication</option>
                <option value={REMINDER_TYPES.APPOINTMENT}>Appointment</option>
                <option value={REMINDER_TYPES.CHECKUP}>Check-up</option>
              </select>
            </div>

            <div>
              <label htmlFor="datetime" className="block text-sm font-medium text-gray-700">
                Date & Time
              </label>
              <input
                type="datetime-local"
                id="datetime"
                name="datetime"
                required
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
              />
            </div>

            <div>
              <label htmlFor="description" className="block text-sm font-medium text-gray-700">
                Description
              </label>
              <textarea
                id="description"
                name="description"
                rows={3}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
              />
            </div>

            <div className="flex justify-end space-x-2">
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="px-4 py-2 border rounded-md text-gray-600 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
              >
                Save Reminder
              </button>
            </div>
          </div>
        </form>
      )}

      <div className="space-y-4">
        {reminders.length === 0 ? (
          <p className="text-center text-gray-500 py-8">
            No reminders set. Click the button above to add one.
          </p>
        ) : (
          reminders.map((reminder) => (
            <div
              key={reminder.id}
              className="bg-white p-4 rounded-lg shadow flex items-center justify-between"
            >
              <div className="flex items-center space-x-4">
                <div className={`p-2 rounded-full ${
                  reminder.type === 'medication' ? 'bg-green-100' :
                  reminder.type === 'appointment' ? 'bg-blue-100' : 'bg-purple-100'
                }`}>
                  {reminder.type === 'medication' ? <Pill className="w-5 h-5" /> :
                   reminder.type === 'appointment' ? <Calendar className="w-5 h-5" /> :
                   <Clock className="w-5 h-5" />}
                </div>
                <div>
                  <h3 className="font-medium">{reminder.title}</h3>
                  <p className="text-sm text-gray-500">
                    {reminder.datetime.toLocaleString()}
                  </p>
                </div>
              </div>
              <button
                onClick={() => {
                  setReminders(reminders.filter(r => r.id !== reminder.id));
                }}
                className="text-red-500 hover:text-red-600"
              >
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}