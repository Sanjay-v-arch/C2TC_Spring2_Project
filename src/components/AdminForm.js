import React, { useState, useEffect } from 'react';
import './CertificateForm.css';

const CertificateForm = ({ fetchCertificates, editingCertificate, setEditingCertificate }) => {
  const [formData, setFormData] = useState({
    certificateName: '',
    issueDate: '',
    studentId: '',
    issuedBy: '',
    expiryDate: '',
    grade: '',
    certificateType: '',
    remarks: ''
  });

  useEffect(() => {
    if (editingCertificate) {
      setFormData(editingCertificate);
    } else {
      setFormData({
        certificateName: '',
        issueDate: '',
        studentId: '',
        issuedBy: '',
        expiryDate: '',
        grade: '',
        certificateType: '',
        remarks: ''
      });
    }
  }, [editingCertificate]);

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingCertificate) {
        await fetch(`http://localhost:8080/api/certificates/${editingCertificate.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData)
        });
      } else {
        await fetch('http://localhost:8080/api/certificates', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData)
        });
      }
      fetchCertificates();
      setEditingCertificate(null);
      setFormData({
        certificateName: '',
        issueDate: '',
        studentId: '',
        issuedBy: '',
        expiryDate: '',
        grade: '',
        certificateType: '',
        remarks: ''
      });
    } catch (error) {
      console.error('Error saving certificate:', error);
    }
  };

  return (
    <div className="form-container">
      <h2>{editingCertificate ? 'Edit Certificate' : 'Add Certificate'}</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" name="certificateName" value={formData.certificateName} onChange={handleChange} placeholder="Certificate Name" required />
        <input type="date" name="issueDate" value={formData.issueDate} onChange={handleChange} required />
        <input type="number" name="studentId" value={formData.studentId} onChange={handleChange} placeholder="Student ID" required />
        <input type="text" name="issuedBy" value={formData.issuedBy} onChange={handleChange} placeholder="Issued By" />
        <input type="date" name="expiryDate" value={formData.expiryDate} onChange={handleChange} />
        <input type="text" name="grade" value={formData.grade} onChange={handleChange} placeholder="Grade" />
        <input type="text" name="certificateType" value={formData.certificateType} onChange={handleChange} placeholder="Certificate Type" />
        <input type="text" name="remarks" value={formData.remarks} onChange={handleChange} placeholder="Remarks" />
        <button type="submit">{editingCertificate ? 'Update Certificate' : 'Add Certificate'}</button>
      </form>
    </div>
  );
};

export default CertificateForm;
