import React, { useState } from 'react';

export default function SimpleForm({ onSubmit, loading }) {
  const [age, setAge] = useState('');
  const [income, setIncome] = useState('');
  const [category, setCategory] = useState('');
  const [occupation, setOccupation] = useState('');

  const submitForm = (e) => {
    e.preventDefault();
    onSubmit({
      age: age ? parseInt(age) : null,
      income: income ? parseInt(income) : null,
      category: category || null,
      occupation: occupation || null,
      state: "all"
    });
  };

  return (
    <form onSubmit={submitForm} className="glass-card p-8 space-y-6">
      
      <div>
        <label className="label-modern">आपकी उम्र (Age)?</label>
        <input type="number" value={age} onChange={(e) => setAge(e.target.value)}
          className="input-modern" placeholder="e.g. 25" required />
      </div>

      <div>
        <label className="label-modern">सालाना कमाई (Yearly Income)?</label>
        <input type="number" value={income} onChange={(e) => setIncome(e.target.value)}
          className="input-modern" placeholder="e.g. 50000" />
      </div>

      <div>
        <label className="label-modern">वर्ग (Category)</label>
        <select value={category} onChange={(e) => setCategory(e.target.value)}
          className="input-modern bg-transparent">
          <option value="" className="bg-surface-900">कोई भी (Any)</option>
          <option value="General" className="bg-surface-900">सामान्य (General)</option>
          <option value="OBC" className="bg-surface-900">OBC</option>
          <option value="SC" className="bg-surface-900">SC</option>
          <option value="ST" className="bg-surface-900">ST</option>
        </select>
      </div>

      <div>
        <label className="label-modern">पेशा (Occupation)</label>
        <select value={occupation} onChange={(e) => setOccupation(e.target.value)}
          className="input-modern bg-transparent">
          <option value="" className="bg-surface-900">कोई भी (Any)</option>
          <option value="Farmer" className="bg-surface-900">किसान (Farmer)</option>
          <option value="Student" className="bg-surface-900">विद्यार्थी (Student)</option>
          <option value="Unemployed" className="bg-surface-900">बेरोजगार (Job Seeker)</option>
        </select>
      </div>

      <button type="submit" className="btn-primary w-full py-5 text-xl" disabled={loading}>
        {loading ? "ढूंढ रहा है..." : "मुझे योजना बताओ 🔍"}
      </button>

      <p className="text-center text-gray-500 text-sm font-medium">
        🔒 We do not store your personal data.
      </p>
    </form>
  );
}
