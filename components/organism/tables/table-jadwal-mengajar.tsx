import { Button } from '@heroui/button'
import { Table, TableBody, TableCell, TableColumn, TableHeader, TableRow } from '@heroui/table'
import React from 'react'

const dataMengajar = [
  {
    waktu: "08:00 - 09:30",
    mapel: "Matematika",
    kelas: "10 RPL 1",
    ruang: "Lab Industri 1",
  },
  {
    waktu: "08:00 - 09:30",
    mapel: "Matematika",
    kelas: "12 RPL 1",
    ruang: "Labkom 1",
  },
  {
    waktu: "08:00 - 09:30",
    mapel: "Matematika",
    kelas: "12 RPL 2",
    ruang: "Lab Industri 1",
  },
  {
    waktu: "08:00 - 09:30",
    mapel: "Matematika",
    kelas: "11 RPL 1",
    ruang: "Lab Industri 1",
  },
  {
    waktu: "08:00 - 09:30",
    mapel: "Matematika",
    kelas: "10 RPL 2",
    ruang: "Lab Industri 2",
  },
  {
    waktu: "08:00 - 09:30",
    mapel: "Matematika",
    kelas: "10 RPL 1",
    ruang: "Lab Industri 1",
  },
  {
    waktu: "08:00 - 09:30",
    mapel: "Matematika",
    kelas: "12 RPL 1",
    ruang: "Labkom 1",
  },
  {
    waktu: "08:00 - 09:30",
    mapel: "Matematika",
    kelas: "12 RPL 2",
    ruang: "Lab Industri 1",
  },
  {
    waktu: "08:00 - 09:30",
    mapel: "Matematika",
    kelas: "11 RPL 1",
    ruang: "Lab Industri 1",
  },
  {
    waktu: "08:00 - 09:30",
    mapel: "Matematika",
    kelas: "10 RPL 2",
    ruang: "Lab Industri 2",
  },
]

const TableJadwalMengajar = () => {
  return (
    <Table
      aria-label="Table Jadwal Mengajar"
      bottomContent="Hari ini : Senin, 12 Juni 2023"
    >
      <TableHeader>
        <TableColumn>Waktu</TableColumn>
        <TableColumn>Mata Pelajaran</TableColumn>
        <TableColumn>Kelas</TableColumn>
        <TableColumn>Ruang</TableColumn>
        <TableColumn>Tanda Tangan</TableColumn>
      </TableHeader>
      <TableBody>
        {dataMengajar.map((item, index) => (
          <TableRow key={index}>
            <TableCell>{item.waktu}</TableCell>
            <TableCell>{item.mapel}</TableCell>
            <TableCell>{item.kelas}</TableCell>
            <TableCell>{item.ruang}</TableCell>
            <TableCell>
              <Button className='bg-[var(--blue)] text-white' size="sm">
                Tandai Hadir
              </Button>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}

export default TableJadwalMengajar