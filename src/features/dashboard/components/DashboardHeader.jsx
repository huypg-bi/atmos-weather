import logo from '@/assets/icons/logo_web.png'
import '../styles/DashboardHeader.css'

export default function DashboardHeader({ search, actions, themeToggle }) {
  return (
    <header className="dashboard-header">
      <h1 className="dashboard-header__brand">
        <img className="dashboard-header__logo" src={logo} alt="" width="44" height="38" />
        <span className="dashboard-header__name">Atmos Weather</span>
      </h1>

      <div className="dashboard-header__search">{search}</div>
      <div className="dashboard-header__actions">{actions}</div>
      <div className="dashboard-header__theme">{themeToggle}</div>
    </header>
  )
}
