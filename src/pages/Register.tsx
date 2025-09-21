import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthForm } from "@/components/auth/AuthForm";
import { toast } from "@/hooks/use-toast";
import { apiService } from "@/services/api";

export default function Register() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>("");
  const navigate = useNavigate();

  const handleRegister = async (data: { username?: string; email: string; password: string; firstName?: string; lastName?: string }) => {
    setLoading(true);
    setError("");

    try {
      if (!data.username || !data.firstName || !data.lastName) {
        setError("All fields are required for registration.");
        return;
      }

      const response = await apiService.register({
        username: data.username,
        email: data.email,
        password: data.password,
        firstName: data.firstName,
        lastName: data.lastName
      });

      // Store user data
      localStorage.setItem('user', JSON.stringify(response.user));
      
      toast({
        title: "Welcome to Nexus Scribe!",
        description: "Your account has been created successfully.",
      });

      navigate('/feed');
    } catch (err: any) {
      setError(err.message || "Failed to create account. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthForm 
      type="register" 
      onSubmit={handleRegister} 
      loading={loading} 
      error={error} 
    />
  );
}