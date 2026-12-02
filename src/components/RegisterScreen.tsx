import errorStyles from '@/styles/components/ErrorMessage.module.css';
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { X, Mail, Lock, User, ArrowLeft, Eye, EyeOff } from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface RegisterScreenProps {
  onRegister: (nickname: string, email: string, password: string) => Promise<void>;
  onBackToLogin: () => void;
  loading?: boolean;
  onClose?: () => void;
}

export const RegisterScreen: React.FC<RegisterScreenProps> = ({
  onRegister,
  onBackToLogin,
  loading = false,
  onClose
}) => {
  const { t } = useTranslation();
  const [nickname, setNickname] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState('');

  const validateForm = (): boolean => {
    setError('');

    if (!nickname.trim()) {
      setError(t('register.error.nicknameRequired') || 'Nickname is required');
      return false;
    }

    if (nickname.trim().length < 2) {
      setError(t('register.error.nicknameTooShort') || 'Nickname must be at least 2 characters');
      return false;
    }

    if (!email.trim()) {
      setError(t('register.error.emailRequired') || 'Email is required');
      return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError(t('register.error.emailInvalid') || 'Invalid email format');
      return false;
    }

    if (!password) {
      setError(t('register.error.passwordRequired') || 'Password is required');
      return false;
    }

    if (password.length < 6) {
      setError(t('register.error.passwordTooShort') || 'Password must be at least 6 characters');
      return false;
    }

    if (password !== confirmPassword) {
      setError(t('register.error.passwordMismatch') || 'Passwords do not match');
      return false;
    }

    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    try {
      await onRegister(nickname.trim(), email.trim(), password);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Registration failed');
    }
  };

  return (
    <div className={onClose ? "" : "min-h-screen flex items-center justify-center bg-background"}>
      
      <Card className="relative w-full max-w-md mx-4 bg-card border-border shadow-xl">
        {onClose && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="absolute right-2 top-2 text-foreground/70 hover:text-foreground hover:bg-secondary/60 z-10"
          >
            <X className="h-4 w-4" />
          </Button>
        )}
        
        <Button
          variant="ghost"
          size="sm"
          onClick={onBackToLogin}
          className="absolute left-2 top-2 text-foreground/70 hover:text-foreground hover:bg-secondary/60"
        >
          <ArrowLeft className="h-4 w-4 mr-1" />
          {t('register.backToLogin') || 'Back'}
        </Button>
        
        <CardHeader className="text-center pt-12">
          <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center">
            <img 
              src="/univoicelogo.png"
              alt="ALAYA Logo" 
              className="w-12 h-12 object-contain"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
          </div>
          <CardTitle className="text-2xl font-bold text-foreground">
            {t('register.title') || 'Create Account'}
          </CardTitle>
          <CardDescription className="text-muted-foreground">
            {t('register.subtitle') || 'Join Univoice community'}
          </CardDescription>
        </CardHeader>
        
        <CardContent className="space-y-4">
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Nickname Field */}
            <div className="space-y-2">
              <Label htmlFor="nickname" className="text-foreground">
                {t('register.nickname') || 'Nickname'}
              </Label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="nickname"
                  type="text"
                  placeholder={t('register.nicknamePlaceholder') || 'Enter your nickname'}
                  value={nickname}
                  onChange={(e) => setNickname(e.target.value)}
                  disabled={loading}
                  className="pl-10 bg-secondary/60 border-border text-foreground placeholder:text-muted-foreground"
                />
              </div>
            </div>

            {/* Email Field */}
            <div className="space-y-2">
              <Label htmlFor="email" className="text-foreground">
                {t('register.email') || 'Email'}
              </Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="email"
                  type="email"
                  placeholder={t('register.emailPlaceholder') || 'Enter your email'}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={loading}
                  className="pl-10 bg-secondary/60 border-border text-foreground placeholder:text-muted-foreground"
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="space-y-2">
              <Label htmlFor="password" className="text-foreground">
                {t('register.password') || 'Password'}
              </Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder={t('register.passwordPlaceholder') || 'Enter your password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={loading}
                  className="pl-10 pr-10 bg-secondary/60 border-border text-foreground placeholder:text-muted-foreground"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {/* Confirm Password Field */}
            <div className="space-y-2">
              <Label htmlFor="confirmPassword" className="text-foreground">
                {t('register.confirmPassword') || 'Confirm Password'}
              </Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder={t('register.confirmPasswordPlaceholder') || 'Re-enter your password'}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  disabled={loading}
                  className="pl-10 pr-10 bg-secondary/60 border-border text-foreground placeholder:text-muted-foreground"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div role="alert" className={`p-3 rounded-md border ${errorStyles.message}`}>
                <p className={`text-sm ${errorStyles.text}`}>{error}</p>
              </div>
            )}

            {/* Submit Button */}
            <Button
              type="submit"
              disabled={loading}
              className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-semibold"
            >
              {loading ? (t('register.registering') || 'Creating account...') : (t('register.submit') || 'Create Account')}
            </Button>
          </form>
          
          <p className="text-xs text-muted-foreground text-center mt-6">
            {t('register.terms') || 'By registering, you agree to our Terms of Service and Privacy Policy'}
          </p>
        </CardContent>
      </Card>
    </div>
  );
};

