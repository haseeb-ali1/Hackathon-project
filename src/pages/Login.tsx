import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthForm } from "@/components/auth/AuthForm";
import { toast } from "@/hooks/use-toast";
import { apiService } from "@/services/api";

export default function Login() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>("");
  const navigate = useNavigate();

  const handleLogin = async (data: { email: string; password: string }) => {
    setLoading(true);
    setError("");

    try {
      const response = await apiService.login({
        email: data.email,
        password: data.password
      });

      // Store user data
      localStorage.setItem('user', JSON.stringify(response.user));
      
      toast({
        title: "Welcome back!",
        description: "You've successfully signed in.",
      });

      navigate('/feed');
    } catch (err: any) {
      setError(err.message || "Invalid email or password. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthForm 
      type="login" 
      onSubmit={handleLogin} 
      loading={loading} 
      error={error} 
    />
  );
}