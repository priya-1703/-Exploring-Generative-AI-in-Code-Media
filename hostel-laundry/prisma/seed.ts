import { prisma } from '../src/lib/prisma';
import bcrypt from 'bcrypt';

async function main() {
  const password = await bcrypt.hash('password123', 10);
  const [student, staffUser] = await Promise.all([
    prisma.user.upsert({
      where: { registrationNo: 'REG123' },
      update: {},
      create: { registrationNo: 'REG123', name: 'Student One', hashedPassword: password, role: 'STUDENT' },
    }),
    prisma.user.upsert({
      where: { registrationNo: 'STAFF001' },
      update: {},
      create: { registrationNo: 'STAFF001', name: 'Staff One', hashedPassword: password, role: 'STAFF' },
    }),
  ]);
  await prisma.staff.upsert({
    where: { userId: staffUser.id },
    update: { name: staffUser.name },
    create: { name: staffUser.name ?? 'Staff One', userId: staffUser.id },
  });
  console.log('Seeded:', { student: student.registrationNo, staff: staffUser.registrationNo });
}

main().catch((e) => { console.error(e); process.exit(1); }).finally(async () => { await prisma.$disconnect(); });
