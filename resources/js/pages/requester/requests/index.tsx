import { Head } from '@inertiajs/react';
import DashboardLayout from '@/layouts/dashboard-layout';
import RequestCard from '@/components/requests/request-card';
import { type RequestItem } from '@/types/request';


export default function Index({ requests }: { requests: RequestItem[] }) {
  return (
    <>
      <Head title="درخواست‌ها" />
      <h1 className="mb-4 text-xl font-bold">درخواست‌ها</h1>
      <div className="space-y-4">
        {requests.map((r) => (
          <RequestCard
            key={r.id}
            item={r}
            actions={<button className="rounded border px-4 py-2 text-sm">ارسال درخواست</button>}
          />
        ))}
      </div>
    </>
  );
}
 
Index.layout = (page: React.ReactNode) => <DashboardLayout is_requster = {false}>{page}</DashboardLayout>;