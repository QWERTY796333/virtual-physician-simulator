import { useCallback, useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useProgress } from '@react-three/drei'
import { PrototypeScene } from '../features/hospital/prototype/PrototypeScene'
import { CAMERA_PRESETS } from '../features/hospital/prototype/prototypeConfig'

function PrototypeLoading({ ready }) {
  const { active, progress } = useProgress()
  if (ready && !active) return null

  return (
    <div className="prototype-loading" role="status" aria-live="polite">
      <div className="prototype-loading__mark" aria-hidden="true">
        <span />
        <span />
      </div>
      <strong>正在构建门诊大厅</strong>
      <span>加载本地人物模型与 PBR 材质 · {Math.round(progress)}%</span>
      <div className="prototype-loading__track">
        <i style={{ width: `${progress}%` }} />
      </div>
    </div>
  )
}

export default function ArtPrototype() {
  const [presetId, setPresetId] = useState(CAMERA_PRESETS[0].id)
  const [sceneReady, setSceneReady] = useState(false)
  const [mode, setMode] = useState('observe')
  const [nearbyInteraction, setNearbyInteraction] = useState(null)
  const [pointerLocked, setPointerLocked] = useState(false)
  const navigate = useNavigate()
  const exploring = mode === 'explore'
  const preset = CAMERA_PRESETS.find((item) => item.id === presetId)

  const handleInteractionChange = useCallback((interaction) => {
    setNearbyInteraction((current) => (
      current?.id === interaction?.id ? current : interaction
    ))
  }, [])

  const enterInteraction = useCallback(() => {
    if (nearbyInteraction) navigate(nearbyInteraction.route)
  }, [nearbyInteraction, navigate])

  const exitExploration = useCallback(() => {
    setNearbyInteraction(null)
    setPointerLocked(false)
    setMode('observe')
  }, [])

  const handlePointerLockChange = useCallback((locked) => {
    setPointerLocked(locked)
  }, [])

  useEffect(() => {
    if (!exploring) return undefined
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        if (pointerLocked) {
          document.exitPointerLock?.()
          return
        }
        exitExploration()
      }
      if (event.key.toLowerCase() === 'e' && nearbyInteraction && !event.repeat) {
        event.preventDefault()
        enterInteraction()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [exploring, nearbyInteraction, enterInteraction, exitExploration, pointerLocked])

  return (
    <main className="art-prototype">
      <section className={`prototype-stage ${exploring ? 'is-exploring' : ''}`} aria-label="现代医院门诊大厅实时 3D 视觉原型">
        <PrototypeScene
          preset={exploring ? CAMERA_PRESETS[1] : preset}
          mode={mode}
          onReady={() => setSceneReady(true)}
          onInteractionChange={handleInteractionChange}
          onPointerLockChange={handlePointerLockChange}
        />
        <PrototypeLoading ready={sceneReady} />

        <header className="prototype-header">
          <div className="prototype-header__brand">
            <span className="prototype-header__cross" aria-hidden="true">+</span>
            <span>
              <strong>虚拟医生模拟器</strong>
              <small>VIRTUAL PHYSICIAN SIMULATOR</small>
            </span>
          </div>
          <div className="prototype-header__status">
            <span className="prototype-header__dot" />
            {exploring ? 'EXPLORATION MODE' : 'REAL-TIME 3D'}
          </div>
          <button
            className="prototype-header__mode"
            type="button"
            onClick={() => {
              if (exploring) exitExploration()
              else setMode('explore')
            }}
            aria-pressed={exploring}
          >
            {exploring ? '返回观察模式' : '进入探索模式'}
          </button>
          <Link to="/" className="prototype-header__back">返回项目首页</Link>
        </header>

        {!exploring && (
          <>
            <div className="prototype-title">
              <span className="prototype-title__eyebrow">ART DIRECTION / 01</span>
              <h1>现代综合医院<br />门诊大厅</h1>
              <p>视觉方向原型 · 可自由旋转与缩放查看</p>
            </div>

            <aside className="prototype-brief" aria-label="原型说明">
              <span className="prototype-brief__index">原型范围</span>
              <strong>先确认空间与美术方向</strong>
              <p>本阶段验证建筑、材质、灯光和人物比例；进入探索模式后可移动角色并前往各功能区。</p>
              <div className="prototype-brief__tags">
                <span>实时渲染</span>
                <span>CC0 人物</span>
                <span>PBR 材质</span>
              </div>
            </aside>

            <div className="prototype-orbit-hint">
              <span className="prototype-orbit-hint__mouse" aria-hidden="true" />
              拖动旋转 · 滚轮缩放 · 右键平移
            </div>

            <nav className="prototype-cameras" aria-label="推荐观察机位">
              <div className="prototype-cameras__label">
                <span>观察机位</span>
                <small>{preset.caption}</small>
              </div>
              <div className="prototype-cameras__buttons">
                {CAMERA_PRESETS.map((item, index) => (
                  <button
                    key={item.id}
                    type="button"
                    className={item.id === presetId ? 'is-active' : ''}
                    onClick={() => setPresetId(item.id)}
                    aria-pressed={item.id === presetId}
                  >
                    <span>0{index + 1}</span>
                    {item.label}
                  </button>
                ))}
              </div>
            </nav>
          </>
        )}

        {exploring && (
          <aside className="prototype-exploration-hud" aria-label="探索模式提示">
            <div className="prototype-exploration-hud__mode">
              <span>EXPLORATION</span>
              <strong>门诊大厅</strong>
            </div>
            <div className="prototype-exploration-hud__controls">
              <span>WASD / 方向键移动</span>
              <span>{pointerLocked ? '移动鼠标旋转视角' : '点击画面锁定鼠标'}</span>
              <span>滚轮调整距离</span>
              <span>{pointerLocked ? 'ESC 释放鼠标' : 'ESC 返回观察模式'}</span>
            </div>
            {nearbyInteraction && (
              <button
                className="prototype-interaction-prompt"
                type="button"
                onClick={enterInteraction}
                aria-label={`${nearbyInteraction.action}：${nearbyInteraction.label}`}
              >
                <kbd>E</kbd>
                <span>
                  <small>附近区域</small>
                  <strong>{nearbyInteraction.label}</strong>
                  <span>{nearbyInteraction.action}</span>
                </span>
                <i aria-hidden="true">→</i>
              </button>
            )}
          </aside>
        )}

        <div className="prototype-corner-note">
          <span>场景 A-01</span>
          <span>门诊大厅 / 1F</span>
        </div>
      </section>
    </main>
  )
}
