import { getTodayDate } from '@/libs/utils/get_today_date'
import { Student } from '@/types/student.types'
import { CalendarDays, Mail, Phone, User, VenusAndMars, Home, BookOpen, Users } from 'lucide-react'
import React from 'react'

const StudentPdf = ({ studentData }: { studentData: Student }) => {
    const url_avatar = process.env.NEXT_PUBLIC_AVATAR_BASE_URL;
    
    return (
        <main style={{padding: '10px', maxWidth: '1200px', margin: '0 auto' }}>
            <nav style={{
                padding: '20px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                borderBottom: '2px solid #e5e7eb',
                marginBottom: '20px'
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <object
                        style={{ maxWidth: '50px', width: '100%', height: 'auto' }}
                        data="/logo.svg"
                        type=""
                    />
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                        <p style={{ fontWeight: 'bold', color: '#5348e8', fontSize: '16px', margin: '0' }}>
                            SIA RPLSMKDJ.
                        </p>
                        <span style={{ fontSize: '12px', color: '#404040', margin: '0' }}>
                            SISTEM INFORMASI AKADEMIK
                        </span>
                    </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <p style={{ color: '#4b5563', fontSize: '14px', margin: '0' }}>File Generated at:</p>
                    <span style={{
                        fontSize: '12px',
                        color: '#5348e8',
                        backgroundColor: '#e0e7ff',
                        padding: '6px 12px',
                        borderRadius: '8px',
                        fontWeight: '500'
                    }}>
                        {getTodayDate()}
                    </span>
                </div>
            </nav>

            {/* Main Content */}
            <div style={{ display: 'flex', gap: '30px', flexWrap: 'wrap' }}>
                {/* Student Photo */}
                <div style={{
                    border: '2px solid #d1d5db',
                    borderRadius: '8px',
                    width: 'fit-content',
                    height: 'fit-content',
                    overflow: 'hidden',
                    flexShrink: 0
                }}>
                    <img
                        src={`${url_avatar}${studentData.foto}`}
                        style={{ objectFit: 'cover', display: 'block' }}
                        alt="student photo"
                        width={200}
                        height={280}
                    />
                </div>

                {/* Student Information Wrapper */}
                <div style={{ flex: '1', minWidth: '600px', display: 'flex', flexDirection: 'column', gap: '30px' }}>

                    {/* Data Personal */}
                    <div>
                        <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            marginBottom: '20px',
                            fontWeight: '600',
                            fontSize: '16px',
                            color: '#5348e8',
                            gap: '8px'
                        }}>
                            <User size={20} />
                            <span>Data Personal</span>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '20px', marginBottom: '20px' }}>
                            <div>
                                <span style={{ display: 'flex', fontSize: '13px', marginBottom: '6px', alignItems: 'center', color: '#4b5563', gap: '6px' }}>
                                    <User size={18} /> Nama:
                                </span>
                                <h1 style={{ color: '#6b7280', fontSize: '14px', margin: '0', fontWeight: '400' }}>
                                    {studentData.namaSiswa || '-'}
                                </h1>
                            </div>

                            <div>
                                <span style={{ display: 'flex', fontSize: '13px', marginBottom: '6px', alignItems: 'center', color: '#4b5563', gap: '6px' }}>
                                    <VenusAndMars size={18} /> Jenis Kelamin:
                                </span>
                                <h1 style={{ color: '#6b7280', fontSize: '14px', margin: '0', fontWeight: '400' }}>
                                    {studentData.jenisKelamin || '-'}
                                </h1>
                            </div>

                            <div>
                                <span style={{ display: 'flex', fontSize: '13px', marginBottom: '6px', alignItems: 'center', color: '#4b5563', gap: '6px' }}>
                                    <CalendarDays size={18} /> Tempat/Tanggal Lahir:
                                </span>
                                <h1 style={{ color: '#6b7280', fontSize: '14px', margin: '0', fontWeight: '400' }}>
                                    {studentData.tempatTanggalLahir || '-'}
                                </h1>
                            </div>

                            <div>
                                <span style={{ display: 'flex', fontSize: '13px', marginBottom: '6px', alignItems: 'center', color: '#4b5563', gap: '6px' }}>
                                    <BookOpen size={18} /> Agama:
                                </span>
                                <h1 style={{ color: '#6b7280', fontSize: '14px', margin: '0', fontWeight: '400' }}>
                                    {studentData.agama || '-'}
                                </h1>
                            </div>

                            <div>
                                <span style={{ display: 'flex', fontSize: '13px', marginBottom: '6px', alignItems: 'center', color: '#4b5563', gap: '6px' }}>
                                    <Mail size={18} /> Email:
                                </span>
                                <h1 style={{ color: '#6b7280', fontSize: '14px', margin: '0', fontWeight: '400', wordBreak: 'break-all' }}>
                                    {studentData.emailSiswa || '-'}
                                </h1>
                            </div>

                            <div>
                                <span style={{ display: 'flex', fontSize: '13px', marginBottom: '6px', alignItems: 'center', color: '#4b5563', gap: '6px' }}>
                                    <Phone size={18} /> No HP:
                                </span>
                                <h1 style={{ color: '#6b7280', fontSize: '14px', margin: '0', fontWeight: '400' }}>
                                    {studentData.noHp || '-'}
                                </h1>
                            </div>
                        </div>

                        <div style={{ display: 'flex', gap: '40px' }}>
                            <div style={{ flex: '1' }}>
                                <span style={{ display: 'flex', fontSize: '13px', marginBottom: '6px', alignItems: 'center', color: '#4b5563', gap: '6px' }}>
                                    <User size={18} /> Nomor Induk Siswa (NIS):
                                </span>
                                <h1 style={{ color: '#6b7280', fontSize: '14px', margin: '0', fontWeight: '400' }}>
                                    {studentData.nis || '-'}
                                </h1>
                            </div>

                            <div style={{ flex: '1' }}>
                                <span style={{ display: 'flex', fontSize: '13px', marginBottom: '6px', alignItems: 'center', color: '#4b5563', gap: '6px' }}>
                                    <User size={18} /> Nomor Induk Siswa Nasional (NISN):
                                </span>
                                <h1 style={{ color: '#6b7280', fontSize: '14px', margin: '0', fontWeight: '400' }}>
                                    {studentData.nisn || '-'}
                                </h1>
                            </div>
                        </div>

                        <div style={{ marginTop: '20px' }}>
                            <span style={{ display: 'flex', fontSize: '13px', marginBottom: '6px', alignItems: 'center', color: '#4b5563', gap: '6px' }}>
                                <Home size={18} /> Alamat:
                            </span>
                            <h1 style={{ color: '#6b7280', fontSize: '14px', margin: '0', fontWeight: '400', lineHeight: '1.6' }}>
                                {studentData.alamat || '-'}
                            </h1>
                        </div>
                    </div>

                    {/* Data Akademik */}
                    <div>
                        <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            marginBottom: '20px',
                            fontWeight: '600',
                            fontSize: '16px',
                            color: '#5348e8',
                            gap: '8px'
                        }}>
                            <BookOpen size={20} />
                            <span>Data Akademik</span>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '20px' }}>
                            <div>
                                <span style={{ display: 'flex', fontSize: '13px', marginBottom: '6px', alignItems: 'center', color: '#4b5563', gap: '6px' }}>
                                    <BookOpen size={18} /> Kelas:
                                </span>
                                <h1 style={{ color: '#6b7280', fontSize: '14px', margin: '0', fontWeight: '400' }}>
                                    {studentData.namaKelas || '-'}
                                </h1>
                            </div>

                            <div>
                                <span style={{ display: 'flex', fontSize: '13px', marginBottom: '6px', alignItems: 'center', color: '#4b5563', gap: '6px' }}>
                                    <CalendarDays size={18} /> Angkatan:
                                </span>
                                <h1 style={{ color: '#6b7280', fontSize: '14px', margin: '0', fontWeight: '400' }}>
                                    {studentData.angkatan || '-'}
                                </h1>
                            </div>
                        </div>
                    </div>

                    {/* Data Orang Tua */}
                    <div>
                        <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            marginBottom: '20px',
                            fontWeight: '600',
                            fontSize: '16px',
                            color: '#5348e8',
                            gap: '8px'
                        }}>
                            <Users size={20} />
                            <span>Data Orang Tua</span>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '20px' }}>
                            <div>
                                <span style={{ display: 'flex', fontSize: '13px', marginBottom: '6px', alignItems: 'center', color: '#4b5563', gap: '6px' }}>
                                    <User size={18} /> Nama Ayah:
                                </span>
                                <h1 style={{ color: '#6b7280', fontSize: '14px', margin: '0', fontWeight: '400' }}>
                                    {studentData.namaAyah || '-'}
                                </h1>
                            </div>

                            <div>
                                <span style={{ display: 'flex', fontSize: '13px', marginBottom: '6px', alignItems: 'center', color: '#4b5563', gap: '6px' }}>
                                    <User size={18} /> Nama Ibu:
                                </span>
                                <h1 style={{ color: '#6b7280', fontSize: '14px', margin: '0', fontWeight: '400' }}>
                                    {studentData.namaIbu || '-'}
                                </h1>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Footer */}
            <div style={{
                marginTop: '50px',
                paddingTop: '20px',
                borderTop: '1px solid #e5e7eb',
                textAlign: 'center',
                fontSize: '12px',
                color: '#9ca3af'
            }}>
                <p style={{ margin: '0' }}>
                    Dokumen ini digenerate secara otomatis oleh Sistem Informasi Akademik RPL SMKDJ
                </p>
            </div>
        </main>
    )
}

export default StudentPdf