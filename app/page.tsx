import ProtectedRoute from "@/components/ProtectedRoute";
import DefaultLayout from "@/layouts/DefaultLayout";

export default function HomePage() {
  return (

      <DefaultLayout>
        
        <h1 className="text-3xl font-bold mb-4">Selamat Datang!</h1>
        <p>Ini halaman Home dengan DefaultLayout, Header, dan Footer.</p>
      </DefaultLayout>

  );
}
