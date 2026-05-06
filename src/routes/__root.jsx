import { createRootRoute, Link, Outlet } from '@tanstack/react-router'
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools'

const RootLayout = () => (
  <>
    <div className="p-2 flex justify-center gap-6 text-[#efefef] bg-neutral-950">
      <Link to="/" className="[&.active]:font-medium">
        Youtube List
      </Link>{' '}
      <Link to="/productList" className="[&.active]:font-medium">
        Product List
      </Link>
      <Link to="/quotes" className="[&.active]:font-medium">
        Quotes
      </Link>
      <Link to="/jokes" className="[&.active]:font-medium">
        Jokes
      </Link>
      <Link to="/cats" className="[&.active]:font-medium">
        Cats
      </Link>
      <Link to="/meals" className="[&.active]:font-medium">
        Meals
      </Link>
      <Link to="/randomUsers" className="[&.active]:font-medium">
        Users
      </Link>
    </div>
    <div className="h-[1px] bg-neutral-700"></div>
    <Outlet />
    <TanStackRouterDevtools />
  </>
)

export const Route = createRootRoute({ component: RootLayout });
