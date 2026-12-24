import { NavLink, Outlet } from "react-router";

export function Layout() {
  return (
    <div className="casca">
      <aside>
        <strong className="marca">CotaLab</strong>
        <nav>
          <NavLink to="/" end>
            Dashboard
          </NavLink>
          <NavLink to="/carteira">Carteira</NavLink>
          <NavLink to="/boletas">Boletas</NavLink>
        </nav>
      </aside>
      <main>
        <Outlet />
      </main>
    </div>
  );
}
