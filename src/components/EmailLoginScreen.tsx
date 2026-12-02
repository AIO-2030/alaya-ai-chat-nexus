import errorStyles from '@/styles/components/ErrorMessage.module.css';
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { X, Mail, Lock, ArrowLeft, Eye, EyeOff, LogIn } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import type { UserInfo } from '../types/user';

interface EmailLoginScreenProps {
  onEmailLogin: (email: string, password: string) => Promise<UserInfo>;
  onBackToLogin: () => void;
  loading?: boolean;
  onClose?: () => void;
}

export const EmailLoginScreen: React.FC<EmailLoginScreenProps> = ({
  onEmailLogin,
  onBackToLogin,
  loading = false,
  onClose
}) => {
  const { t } = useTranslation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const validateForm = (): boolean => {
    setError('');

    if (!email.trim()) {
      setError(t('emailLogin.error.emailRequired') || 'Email is required');
      return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError(t('emailLogin.error.emailInvalid') || 'Invalid email format');
      return false;
    }

    if (!password) {
      setError(t('emailLogin.error.passwordRequired') || 'Password is required');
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
      await onEmailLogin(email.trim(), password);
    } catch (err) {
      setError(err instanceof Error ? err.message : t('emailLogin.error.loginFailed') || 'Login failed');
    }
  };

  return (
    <div className={onClose ? "" : "min-h-screen flex items-center justify-center bg-background"}>
      
      <Card 
        className="relative w-full max-w-md mx-4 bg-card border-border shadow-xl"
        style={{
          WebkitFontSmoothing: 'antialiased',
          MozOsxFontSmoothing: 'grayscale',
          WebkitTapHighlightColor: 'transparent',
          WebkitBackfaceVisibility: 'hidden',
          backfaceVisibility: 'hidden',
          transform: 'translateZ(0)',
        }}
      >
        {onClose && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="absolute right-2 top-2 text-foreground/70 hover:text-foreground hover:bg-secondary/60 z-10"
            style={{ WebkitTapHighlightColor: 'transparent' }}
          >
            <X className="h-4 w-4" />
          </Button>
        )}
        
        <Button
          variant="ghost"
          size="sm"
          onClick={onBackToLogin}
          className="absolute left-2 top-2 text-foreground/70 hover:text-foreground hover:bg-secondary/60"
          style={{ WebkitTapHighlightColor: 'transparent' }}
        >
          <ArrowLeft className="h-4 w-4 mr-1" />
          {t('emailLogin.back') || 'Back'}
        </Button>
        
        <CardHeader className="text-center pt-12">
          <div 
            className="w-16 h-16 mx-auto mb-4 flex items-center justify-center bg-secondary rounded-2xl border border-border"
            style={{
              WebkitTransform: 'translateZ(0)',
              transform: 'translateZ(0)',
            }}
          >
            <Mail className="h-8 w-8 text-brand-600" style={{ WebkitTransform: 'translateZ(0)' }} />
          </div>
          <CardTitle 
            className="text-2xl font-bold text-foreground"
            style={{
              WebkitFontSmoothing: 'antialiased',
              MozOsxFontSmoothing: 'grayscale',
              textRendering: 'optimizeLegibility',
              fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
            }}
          >
            {t('emailLogin.title') || 'Email Login'}
          </CardTitle>
          <CardDescription 
            className="text-muted-foreground"
            style={{
              WebkitFontSmoothing: 'antialiased',
              MozOsxFontSmoothing: 'grayscale',
              textRendering: 'optimizeLegibility',
              fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
            }}
          >
            {t('emailLogin.subtitle') || 'Sign in with your email and password'}
          </CardDescription>
        </CardHeader>
        
        <CardContent className="space-y-4">
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email Field */}
            <div className="space-y-2">
              <Label htmlFor="email" className="text-foreground">
                {t('emailLogin.email') || 'Email'}
              </Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="email"
                  type="email"
                  placeholder={t('emailLogin.emailPlaceholder') || 'Enter your email'}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={loading}
                  className="pl-10 bg-secondary/60 border-border text-foreground placeholder:text-muted-foreground focus:border-brand-500 focus:ring-brand-600"
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="space-y-2">
              <Label htmlFor="password" className="text-foreground">
                {t('emailLogin.password') || 'Password'}
              </Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder={t('emailLogin.passwordPlaceholder') || 'Enter your password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={loading}
                  className="pl-10 pr-10 bg-secondary/60 border-border text-foreground placeholder:text-muted-foreground focus:border-brand-500 focus:ring-brand-600"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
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
              className="w-full bg-primary text-primary-foreground font-semibold py-6 shadow-sm hover:bg-primary/90 hover:shadow-md border-0 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              style={{
                WebkitTapHighlightColor: 'transparent',
                WebkitFontSmoothing: 'antialiased',
                MozOsxFontSmoothing: 'grayscale',
                WebkitTransform: 'translateZ(0)',
                transform: 'translateZ(0)',
                fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
              }}
            >
              <LogIn className="h-5 w-5 mr-2" />
              <span>
                {loading ? (t('emailLogin.loggingIn') || 'Signing in...') : (t('emailLogin.submit') || 'Sign In')}
              </span>
            </Button>
          </form>
          
          <p 
            className="text-xs text-muted-foreground text-center mt-6"
            style={{
              WebkitFontSmoothing: 'antialiased',
              MozOsxFontSmoothing: 'grayscale',
              textRendering: 'optimizeLegibility',
              fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
            }}
          >
            {t('emailLogin.terms') || 'By signing in, you agree to our Terms of Service and Privacy Policy'}
          </p>
        </CardContent>
      </Card>
    </div>
  );
};

