export default function BluePatches() {
  return (
    <div className="fixed inset-0 -z-10 pointer-events-none">
      <div className="absolute -top-24 -left-16 w-[420px] h-[420px] rounded-full blur-3xl bg-neon-blue/25 patch-float" />
      <div className="absolute top-1/3 right-10 w-[360px] h-[360px] rounded-full blur-3xl bg-gradient-to-br from-neon-blue/30 to-neon-purple/15 patch-float" style={{ animationDelay: '2s' }} />
      <div className="absolute bottom-10 left-1/4 w-[480px] h-[480px] rounded-full blur-3xl bg-gradient-to-tr from-neon-blue/20 to-neon-pink/10 patch-float" style={{ animationDelay: '4s' }} />
    </div>
  )
}