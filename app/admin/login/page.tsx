import LoginForm from "@/components/admin/LoginForm";

export default function AdminLoginPage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-5 gap-6">
      <h1 className="text-xl font-bold text-white">Accesso amministratore</h1>
      <LoginForm />
    </main>
  );
}
