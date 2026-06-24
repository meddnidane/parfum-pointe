import { useEffect } from 'react';
import { useRouterState } from '@tanstack/react-router';
import nprogress from 'nprogress';
import 'nprogress/nprogress.css';

// Configure nprogress
nprogress.configure({ 
  showSpinner: false,
  easing: 'ease',
  speed: 500,
  minimum: 0.3
});

export default function ProgressBar() {
  const routerState = useRouterState();
  const isLoading = routerState.isLoading;

  useEffect(() => {
    if (isLoading) {
      nprogress.start();
    } else {
      nprogress.done();
    }

    return () => {
      nprogress.done();
    };
  }, [isLoading]);

  return null;
}
