// Print-only document header. Hidden on screen; shown at the top of the
// printed/PDF export so the first page carries name and contact details.
export default function PrintHeader() {
  return (
    <div className="print-only print-header">
      <div className="print-header-row">
        <img
          src={`${import.meta.env.BASE_URL}assets/logo-dark.png`}
          alt=""
          width={133}
          height={160}
          className="print-logo"
        />
        <div>
          <p className="print-name">Yanuar Arifin Ilham</p>
          <p className="print-tagline">
            Information Systems Student · Data, Cloud &amp; Full-Stack Builder
          </p>
          <p className="print-contact">
            yanuararifinilham2019@gmail.com · Jakarta, Indonesia · github.com/Pluuvv ·
            linkedin.com/in/yanuararifinilham
          </p>
        </div>
      </div>
    </div>
  )
}
