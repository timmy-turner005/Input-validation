import AuthHeader from "@/features/auth/components/AuthHeader";
import HideWhenAuthenticated from "@/features/auth/components/HideWhenAuthenticated";

export default function AuthLayout({ children }) {
  return (
    <>
      <HideWhenAuthenticated>
        <AuthHeader />
      </HideWhenAuthenticated>
      {children}
    </>
  );
}
