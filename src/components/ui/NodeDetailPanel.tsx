import { useEffect } from 'react';
import type { ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { useSceneStore } from '@/store';
import { pagePath } from '@/utils/navigation';
import { getSceneNode, NODE_KIND_COLOR, NODE_KIND_LABEL } from '@/utils/scene';

/**
 * 3D 节点详情面板
 * 3D 场景中点击节点 → Zustand.selectedNodeId → 本面板
 */
export function NodeDetailPanel(): ReactNode {
  const navigate = useNavigate();
  const selectedNodeId = useSceneStore((state) => state.selectedNodeId);
  const node = getSceneNode(selectedNodeId);

  useEffect(() => {
    if (!selectedNodeId) return;
    const onKeyDown = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') useSceneStore.getState().clearSelection();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedNodeId]);

  return (
    <AnimatePresence>
      {node ? (
        <motion.aside
          key={node.id}
          className="node-panel surface"
          role="dialog"
          aria-label={`${node.label} 节点详情`}
          initial={{ opacity: 0, y: 24, filter: 'blur(6px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          exit={{ opacity: 0, y: 16, filter: 'blur(6px)' }}
          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="node-panel__head">
            <span className="node-panel__kicker">
              NODE INSPECTOR · {NODE_KIND_LABEL[node.kind]}
            </span>
            <button
              type="button"
              className="icon-button"
              aria-label="关闭节点详情"
              onClick={() => useSceneStore.getState().clearSelection()}
            >
              <span aria-hidden="true">×</span>
            </button>
          </div>

          <div className="node-panel__title-row">
            <span
              className="node-panel__swatch"
              style={{ background: NODE_KIND_COLOR[node.kind] }}
            />
            <h3 className="node-panel__title">{node.label}</h3>
          </div>
          <p className="node-panel__code">{node.code}</p>
          <p className="node-panel__desc">{node.description}</p>

          <dl className="node-panel__metrics">
            {node.metrics.map((metric) => (
              <div key={metric.label} className="node-panel__metric">
                <dt>{metric.label}</dt>
                <dd>{metric.value}</dd>
              </div>
            ))}
          </dl>

          <div className="node-panel__actions">
            <button
              type="button"
              className="ghost-link"
              onClick={() => {
                useSceneStore.getState().clearSelection();
                navigate(pagePath('research'));
              }}
            >
              查看对应研究方向 →
            </button>
            <span className="node-panel__esc">ESC 关闭</span>
          </div>
        </motion.aside>
      ) : null}
    </AnimatePresence>
  );
}
