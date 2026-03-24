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
    <form onSubmit={submitForm} className="bg-white p-8 rounded-3xl shadow-xl space-y-8 border-t-8 border-brand-500">
      
      {/* Age */}
      <div>
        <label className="label-huge">आपकी उम्र (Age)?</label>
        <input 
          type="number" 
          value={age} onChange={(e) => setAge(e.target.value)}
          className="input-huge" 
          placeholder="e.g. 25"
          required
        />
      </div>

      {/* Income */}
      <div>
        <label className="label-huge">सालाना कमाई (Yearly Income)?</label>
        <input 
          type="number" 
          value={income} onChange={(e) => setIncome(e.target.value)}
          className="input-huge" 
          placeholder="e.g. 50000"
        />
      </div>

      {/* Category */}
      <div>
        <label className="label-huge">वर्ग (Caste / Category)</label>
        <select value={category} onChange={(e) => setCategory(e.target.value)} className="input-huge bg-white">
          <option value="">कोई भी (Any)</option>
          <option value="General">सामान्य (General)</option>
          <option value="OBC">OBC</option>
          <option value="SC">SC</option>
          <option value="ST">ST</option>
        </select>
      </div>

      {/* Occupation */}
      <div>
        <label className="label-huge">पेशा (Work / Occupation)</label>
        <select value={occupation} onChange={(e) => setOccupation(e.target.value)} className="input-huge bg-white">
          <option value="">कोई भी (Any)</option>
          <option value="Farmer">किसान (Farmer)</option>
          <option value="Student">विद्यार्थी (Student)</option>
          <option value="Unemployed">बेरोजगार (Job Seeker)</option>
        </select>
      </div>

      <button type="submit" className="btn-primary mt-12 block" disabled={loading}>
        {loading ? "ढूंढ रहा है..." : "मुझे योजना बताओ 🔍"}
      </button>

      <p className="text-center text-gray-400 mt-4 text-sm font-bold">
        We do not store your personal data.
      </p>

    </form>
  )
}
