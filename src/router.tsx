import { createRootRoute, createRoute, createRouter, redirect, Outlet, lazyRouteComponent } from '@tanstack/react-router';
import MainLayout from './components/shared/MainLayout';
import AdminLayout from './components/admin/AdminLayout';

// Pages Import (Lazy Loaded)
const Home = lazyRouteComponent(() => import('./pages/Home'));
const CollectionsPage = lazyRouteComponent(() => import('./pages/CollectionsPage'));
const CollectionPage = lazyRouteComponent(() => import('./pages/CollectionPage'));
const Catalogue = lazyRouteComponent(() => import('./pages/Catalogue'));
const ProductDetail = lazyRouteComponent(() => import('./pages/ProductDetail'));
const Cart = lazyRouteComponent(() => import('./pages/Cart'));
const Checkout = lazyRouteComponent(() => import('./pages/Checkout'));
const CheckoutSuccess = lazyRouteComponent(() => import('./pages/CheckoutSuccess'));
const Login = lazyRouteComponent(() => import('./pages/Login'));
const Register = lazyRouteComponent(() => import('./pages/Register'));
const ForgotPassword = lazyRouteComponent(() => import('./pages/ForgotPassword'));
const ResetPassword = lazyRouteComponent(() => import('./pages/ResetPassword'));
const Account = lazyRouteComponent(() => import('./pages/Account'));
const OrderDetails = lazyRouteComponent(() => import('./pages/OrderDetails'));
const Packs = lazyRouteComponent(() => import('./pages/Packs'));
const PackBuilder = lazyRouteComponent(() => import('./pages/PackBuilder'));
const Contact = lazyRouteComponent(() => import('./pages/Contact'));
const SuiviCommande = lazyRouteComponent(() => import('./pages/SuiviCommande'));

// Admin Imports (Lazy Loaded)
const Dashboard = lazyRouteComponent(() => import('./pages/admin/Dashboard'));
const ProductsList = lazyRouteComponent(() => import('./pages/admin/ProductsList'));
const ProductAdd = lazyRouteComponent(() => import('./pages/admin/ProductAdd'));
const Orders = lazyRouteComponent(() => import('./pages/admin/Orders'));
const Collections = lazyRouteComponent(() => import('./pages/admin/Collections'));
const Coupons = lazyRouteComponent(() => import('./pages/admin/Coupons'));
const Revenue = lazyRouteComponent(() => import('./pages/admin/Revenue'));
const Settings = lazyRouteComponent(() => import('./pages/admin/Settings'));


// --- 1. ROOT ROUTE ---
const rootRoute = createRootRoute({
  component: () => (
    <MainLayout>
      <Outlet />
    </MainLayout>
  ),
});

// --- 2. PUBLIC ROUTES ---
const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: Home,
});

const catalogueRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/catalogue',
  component: Catalogue,
});

const collectionsIndexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/collections',
  component: CollectionsPage,
});

const collectionRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/collections/$slug',
  component: CollectionPage,
});

const productRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/produit/$slug',
  component: ProductDetail,
});

const packsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/packs',
  component: Packs,
});

const packBuilderRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/packs/builder',
  component: PackBuilder,
});

const cartRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/panier',
  component: Cart,
});

const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/connexion',
  component: Login,
  beforeLoad: () => {
    const isAuthenticated = localStorage.getItem('twins-fragrance-auth')?.includes('"isAuthenticated":true');
    if (isAuthenticated) throw redirect({ to: '/compte' });
  }
});

const registerRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/inscription',
  component: Register,
  beforeLoad: () => {
    const isAuthenticated = localStorage.getItem('twins-fragrance-auth')?.includes('"isAuthenticated":true');
    if (isAuthenticated) throw redirect({ to: '/compte' });
  }
});

const forgotPasswordRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/mot-de-passe/oublie',
  component: ForgotPassword,
  beforeLoad: () => {
    const isAuthenticated = localStorage.getItem('twins-fragrance-auth')?.includes('"isAuthenticated":true');
    if (isAuthenticated) throw redirect({ to: '/compte' });
  }
});

const resetPasswordRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/mot-de-passe/reset',
  component: ResetPassword,
  beforeLoad: () => {
    const isAuthenticated = localStorage.getItem('twins-fragrance-auth')?.includes('"isAuthenticated":true');
    if (isAuthenticated) throw redirect({ to: '/compte' });
  },
  validateSearch: (search: Record<string, unknown>) => {
    return {
      token: search.token as string,
      email: search.email as string,
    };
  },
});

const contactRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/contact',
  component: Contact,
});

const suiviCommandeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/suivi-commande',
  component: SuiviCommande,
});


// --- 3. PROTECTED ROUTES (CLIENT) ---
const accountRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/compte',
  beforeLoad: () => {
    const isAuthenticated = localStorage.getItem('twins-fragrance-auth')?.includes('"isAuthenticated":true');
    if (!isAuthenticated) {
      throw redirect({ to: '/connexion' });
    }
  },
  component: Account,
});

const orderDetailsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/compte/commandes/$id',
  beforeLoad: () => {
    const isAuthenticated = localStorage.getItem('twins-fragrance-auth')?.includes('"isAuthenticated":true');
    if (!isAuthenticated) {
      throw redirect({ to: '/connexion' });
    }
  },
  component: OrderDetails,
});

const checkoutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/checkout',
  component: Checkout,
});

const checkoutSuccessRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/checkout/succes',
  validateSearch: (search: Record<string, unknown>) => {
    return {
      order_number: (search.order_number as string) || undefined,
    };
  },
  component: CheckoutSuccess,
});


// --- 4. PROTECTED ROUTES (ADMIN) ---
// Route parent pour l'admin avec protection de rôle
const adminBaseRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/admin',
  beforeLoad: () => {
    // Lecture sécurisée du rôle depuis Zustand persisté
    const rawAuth = localStorage.getItem('twins-fragrance-auth');
    if (!rawAuth) throw redirect({ to: '/connexion' });

    try {
      const authState = JSON.parse(rawAuth);
      const userRole = authState?.state?.user?.role;
      
      if (userRole !== 'admin') {
        throw redirect({ to: '/catalogue' });
      }
    } catch (e) {
      throw redirect({ to: '/' });
    }
  },
  component: () => (
    <AdminLayout>
      <Outlet />
    </AdminLayout>
  ),
});

const adminDashboardRoute = createRoute({
  getParentRoute: () => adminBaseRoute,
  path: '/',
  component: Dashboard,
});

const adminProductsRoute = createRoute({
  getParentRoute: () => adminBaseRoute,
  path: '/produits',
  component: ProductsList,
});

const adminProductAddRoute = createRoute({
  getParentRoute: () => adminBaseRoute,
  path: '/produits/new',
  component: ProductAdd,
});

const adminOrdersRoute = createRoute({
  getParentRoute: () => adminBaseRoute,
  path: '/commandes',
  component: Orders,
});

const adminCollectionsRoute = createRoute({
  getParentRoute: () => adminBaseRoute,
  path: '/collections',
  component: Collections,
});

const adminRevenueRoute = createRoute({
  getParentRoute: () => adminBaseRoute,
  path: '/revenus',
  component: Revenue,
});

const adminCouponsRoute = createRoute({
  getParentRoute: () => adminBaseRoute,
  path: '/coupons',
  component: Coupons,
});

const adminSettingsRoute = createRoute({
  getParentRoute: () => adminBaseRoute,
  path: '/parametres',
  component: Settings,
});


// --- 5. ROUTE TREE & ROUTER ---
const routeTree = rootRoute.addChildren([
  indexRoute,
  catalogueRoute,
  collectionsIndexRoute,
  collectionRoute,
  productRoute,
  packsRoute,
  packBuilderRoute,
  cartRoute,
  loginRoute,
  registerRoute,
  forgotPasswordRoute,
  resetPasswordRoute,
  contactRoute,
  suiviCommandeRoute,
  checkoutRoute,
  checkoutSuccessRoute,
  accountRoute,
  orderDetailsRoute,
  adminBaseRoute.addChildren([
    adminDashboardRoute,
    adminProductsRoute,
    adminProductAddRoute,
    adminOrdersRoute,
    adminCollectionsRoute,
    adminRevenueRoute,
    adminCouponsRoute,
    adminSettingsRoute,
  ]),
]);

export const router = createRouter({ routeTree });

// Register router for type safety
declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}
