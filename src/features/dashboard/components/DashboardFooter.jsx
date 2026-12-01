import '../styles/DashboardFooter.css'

export default function DashboardFooter() {
  return (
    <footer className="dashboard-footer">
      Dữ liệu thời tiết từ{' '}
      <a href="https://open-meteo.com/" target="_blank" rel="noreferrer">
        Open-Meteo
      </a>
      {' • '}Tên địa điểm từ{' '}
      <a href="https://www.bigdatacloud.com/" target="_blank" rel="noreferrer">
        BigDataCloud
      </a>
    </footer>
  )
}
