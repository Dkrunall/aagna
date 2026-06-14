export default function PageTransition() {
  return (
    <div id="page-transition" className="fixed inset-0 pointer-events-none -z-30" style={{ opacity: 0 }}>
      <div className="absolute inset-0 bg-gradient-to-br from-neon-pink/20 via-neon-purple/20 to-neon-blue/20" />
    </div>
  )
}