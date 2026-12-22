import { connectDB } from '@/lib/mongodb';
import Enquiry from '@/models/Enquiry';
import { getAdmin } from '@/lib/auth';
import { csvCell } from '@/lib/validate';

export async function GET() {
  if (!(await getAdmin())) return new Response('Unauthorized', { status: 401 });
  await connectDB();
  const rows = await Enquiry.find().sort({ createdAt: -1 }).limit(5000).lean();
  const head = ['Date', 'Name', 'Email', 'Phone', 'Company', 'Type', 'Budget', 'Status', 'Message'];
  const lines = [head.map(csvCell).join(',')];
  for (const r of rows) {
    lines.push([r.createdAt?.toISOString(), r.name, r.email, r.phone, r.company, r.projectType, r.budget, r.status, r.message].map(csvCell).join(','));
  }
  return new Response('﻿' + lines.join('\r\n'), {
    headers: { 'Content-Type': 'text/csv; charset=utf-8', 'Content-Disposition': 'attachment; filename="enquiries.csv"' },
  });
}
