import { useState, useEffect } from "react";

export function useAuth() {
  const [user, setUser] = useState({
    firstName: "Alex",
    email: "alex@creator.com",
    profileImageUrl: "https://images.unsplash.com/photo-1494790108755-2616b612b47c?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100"
  });
  const [isLoading, setIsLoading] = useState(false);

  return {
    user,
    isLoading,
    isAuthenticated: true,
  };
}
