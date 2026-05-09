import DefaultLayout from "@/layouts/DefaultLayout";
import SettingTable from "./SettingTable";


export default function AboutPage() {
  return (
    <DefaultLayout>
      
  <div className="mb-2 bg-white border border-gray-200 rounded-lg px-4 py-2 shadow-sm">
  <h1 className="text-xl sm:text-2xl font-semibold text-gray-500">
    Data Karyawan
  </h1>
</div>
      <SettingTable />
    </DefaultLayout>
  );
}
