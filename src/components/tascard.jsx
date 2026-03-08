import { useContext } from "react"
import { TaskContext } from "./context/taskContext"

export function Tascard({ tasks }) {
  const { deletetask } = useContext(TaskContext)

  return (
    <div
      style={{
        background: "linear-gradient(135deg, #0a0a0f 0%, #0d0d1a 100%)",
        border: "1px solid #00fff2",
        borderRadius: "12px",
        padding: "24px",
        position: "relative",
        overflow: "hidden",
        boxShadow: "0 0 20px rgba(0,255,242,0.15), 0 0 60px rgba(0,255,242,0.05), inset 0 0 30px rgba(0,255,242,0.03)",
        transition: "all 0.3s ease",
        cursor: "default",
        fontFamily: "'Courier New', monospace",
      }}
      onMouseEnter={e => {
        e.currentTarget.style.boxShadow = "0 0 30px rgba(0,255,242,0.4), 0 0 80px rgba(0,255,242,0.15), inset 0 0 40px rgba(0,255,242,0.05)"
        e.currentTarget.style.transform = "translateY(-4px) scale(1.02)"
        e.currentTarget.style.borderColor = "#ff00ff"
      }}
      onMouseLeave={e => {
        e.currentTarget.style.boxShadow = "0 0 20px rgba(0,255,242,0.15), 0 0 60px rgba(0,255,242,0.05), inset 0 0 30px rgba(0,255,242,0.03)"
        e.currentTarget.style.transform = "translateY(0) scale(1)"
        e.currentTarget.style.borderColor = "#00fff2"
      }}
    >
      {/* Decorative corner accents */}
      <div style={{position:"absolute",top:0,left:0,width:16,height:16,borderTop:"2px solid #ff00ff",borderLeft:"2px solid #ff00ff",borderRadius:"12px 0 0 0"}}/>
      <div style={{position:"absolute",top:0,right:0,width:16,height:16,borderTop:"2px solid #ff00ff",borderRight:"2px solid #ff00ff",borderRadius:"0 12px 0 0"}}/>
      <div style={{position:"absolute",bottom:0,left:0,width:16,height:16,borderBottom:"2px solid #ff00ff",borderLeft:"2px solid #ff00ff",borderRadius:"0 0 0 12px"}}/>
      <div style={{position:"absolute",bottom:0,right:0,width:16,height:16,borderBottom:"2px solid #ff00ff",borderRight:"2px solid #ff00ff",borderRadius:"0 0 12px 0"}}/>

      {/* Scanline overlay */}
      <div style={{
        position:"absolute",inset:0,
        background:"repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,255,242,0.02) 2px, rgba(0,255,242,0.02) 4px)",
        pointerEvents:"none",borderRadius:"12px"
      }}/>

      {/* Status indicator */}
      <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:12}}>
        <div style={{width:8,height:8,borderRadius:"50%",background:"#00ff88",boxShadow:"0 0 8px #00ff88",animation:"pulse 1.5s infinite"}}/>
        <span style={{color:"#00ff88",fontSize:"10px",letterSpacing:"3px",textTransform:"uppercase"}}>ACTIVE</span>
      </div>

      <h1 style={{
        fontSize:"22px",fontWeight:900,
        color:"#00fff2",
        letterSpacing:"2px",
        textTransform:"uppercase",
        textShadow:"0 0 10px rgba(0,255,242,0.8), 0 0 20px rgba(0,255,242,0.4)",
        margin:0,
      }}>
        ▸ {tasks.nombre}
      </h1>

      <p style={{
        color:"#ff00ff",
        marginTop:8,
        fontSize:"15px",
        letterSpacing:"1px",
        textShadow:"0 0 8px rgba(255,0,255,0.6)",
        opacity:0.9,
      }}>
        {tasks.apellido}
      </p>

      {/* Divider */}
      <div style={{
        height:1,marginTop:16,marginBottom:16,
        background:"linear-gradient(90deg, transparent, #00fff2, #ff00ff, transparent)",
        opacity:0.4
      }}/>

      <button
        onClick={() => deletetask(tasks.id)}
        style={{
          padding:"10px 20px",
          background:"linear-gradient(135deg, #ff00ff 0%, #7700ff 50%, #00fff2 100%)",
          backgroundSize:"200% 200%",
          color:"#fff",
          fontWeight:700,
          fontSize:"13px",
          letterSpacing:"2px",
          textTransform:"uppercase",
          border:"none",
          borderRadius:"6px",
          cursor:"pointer",
          boxShadow:"0 0 15px rgba(255,0,255,0.5), 0 0 30px rgba(255,0,255,0.2)",
          transition:"all 0.3s ease",
          fontFamily:"'Courier New', monospace",
          position:"relative",
          overflow:"hidden",
        }}
        onMouseEnter={e => {
          e.currentTarget.style.boxShadow = "0 0 25px rgba(255,0,255,0.8), 0 0 50px rgba(255,0,255,0.4)"
          e.currentTarget.style.transform = "scale(1.05)"
          e.currentTarget.style.filter = "brightness(1.2)"
        }}
        onMouseLeave={e => {
          e.currentTarget.style.boxShadow = "0 0 15px rgba(255,0,255,0.5), 0 0 30px rgba(255,0,255,0.2)"
          e.currentTarget.style.transform = "scale(1)"
          e.currentTarget.style.filter = "brightness(1)"
        }}
      >
        ⚡ ELIMINAR
      </button>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(0.8); }
        }
      `}</style>
    </div>
  )
}