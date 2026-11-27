import { Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import { CreateMedicineDto } from './dto/create-medicine.dto';
import { UpdateMedicineDto } from './dto/update-medicine.dto';
import { Medicine } from './medicine.entity';

@Injectable()
export class MedicinesService {
  private items: Medicine[] = [
    {
      id: '1',
      title: 'Парацетамол',
      price: 85,
      dosageMg: 500,
      isPrescriptionRequired: false,
      expirationDate: '2028-05-01',
    },
    {
      id: '2',
      title: 'Амоксицилін',
      price: 140,
      dosageMg: 250,
      isPrescriptionRequired: true,
      expirationDate: '2027-11-30',
    },
    {
      id: '3',
      title: 'Ібупрофен',
      price: 110,
      dosageMg: 400,
      isPrescriptionRequired: false,
      expirationDate: '2028-02-15',
    },
  ];

  findAll(search?: string, limit?: number): Medicine[] {
    let result = this.items;
    if (search) {
      const needle = search.toLowerCase();
      result = result.filter((m) => m.title.toLowerCase().includes(needle));
    }
    return limit !== undefined ? result.slice(0, limit) : result;
  }

  findOne(id: string): Medicine {
    const item = this.items.find((m) => m.id === id);
    if (!item) {
      throw new NotFoundException(`Сутність з ID ${id} не знайдена`);
    }
    return item;
  }

  create(dto: CreateMedicineDto): Medicine {
    const item: Medicine = { id: randomUUID(), ...dto };
    this.items.push(item);
    return item;
  }

  update(id: string, dto: UpdateMedicineDto): Medicine {
    const item = this.findOne(id);
    // оновлюються лише передані поля
    const defined = Object.fromEntries(
      Object.entries(dto).filter(([, v]) => v !== undefined),
    );
    Object.assign(item, defined);
    return item;
  }

  remove(id: string): void {
    const item = this.findOne(id);
    this.items = this.items.filter((m) => m.id !== item.id);
  }
}
