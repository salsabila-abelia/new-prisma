import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateParkingDto } from './dto/create-parking.dto';
import { UpdateParkingDto } from './dto/update-parking.dto';

@Injectable()
export class ParkingService {
  constructor(private prisma: PrismaService) {}

  // Perhitungan total berdasarkan aturan soal
  hitungTotal(jenis: string, durasi: number): number {
    if (jenis === 'roda2') {
      if (durasi === 1) return 3000;
      return 3000 + (durasi - 1) * 2000;
    }

    if (jenis === 'roda4') {
      if (durasi === 1) return 6000;
      return 6000 + (durasi - 1) * 4000;
    }

    return 0;
  }

  // CREATE
  async create(data: CreateParkingDto) {
    const total = this.hitungTotal(data.jenis_kendaraan, data.durasi);

    return this.prisma.parkir.create({
      data: {
        plat_nomor: data.plat_nomor,
        jenis_kendaraan: data.jenis_kendaraan,
        durasi: data.durasi,
        total,
      },
    });
  }

  // GET ALL + BONUS: Search, Filter, Pagination
  async findAll(query: any) {
    const { page = 1, limit = 10, search, jenis_kendaraan } = query;

    return this.prisma.parkir.findMany({
      where: {
        plat_nomor: search ? { contains: search } : undefined,
        jenis_kendaraan: jenis_kendaraan || undefined,
      },
      skip: (page - 1) * limit,
      take: Number(limit),
      orderBy: { id: 'asc' },
    });
  }

  // GET BY ID
  async findOne(id: number) {
    const data = await this.prisma.parkir.findUnique({ where: { id } });
    if (!data) throw new NotFoundException('Data parkir tidak ditemukan');
    return data;
  }

  // BONUS: PATCH (Update durasi + total)
  async update(id: number, body: UpdateParkingDto) {
    const data = await this.findOne(id);

    const newDurasi = body.durasi ?? data.durasi;
    const newJenis = body.jenis_kendaraan ?? data.jenis_kendaraan;

    const total = this.hitungTotal(newJenis, newDurasi);

    return this.prisma.parkir.update({
      where: { id },
      data: {
        ...body,
        total,
      },
    });
  }

  // BONUS: DELETE
  async remove(id: number) {
    await this.findOne(id);
    return this.prisma.parkir.delete({ where: { id } });
  }

  // Total Pendapatan
  async totalPendapatan() {
    const sum = await this.prisma.parkir.aggregate({
      _sum: { total: true },
    });

    return { total_pendapatan: sum._sum.total || 0 };
  }
}
