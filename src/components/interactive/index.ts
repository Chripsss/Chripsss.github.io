import React from 'react';
import type { InteractiveWidgetId } from '../../types/portfolio';
import { TtoTransportChart } from './TtoTransportChart';
import { RhacEisChart } from './RhacEisChart';
import { CntStressStrainChart } from './CntStressStrainChart';
import { AnataseCrystalViewer } from './AnataseCrystalViewer';
import { MagnetronSputterViewer } from './MagnetronSputterViewer';
import { HotPressAbstractViewer } from './HotPressAbstractViewer';
import { ThermotalkersAssemblyViewer } from './ThermotalkersAssemblyViewer';
import { CntAtomisticViewer } from './CntAtomisticViewer';
import { FccCopperChart } from './FccCopperChart';
import { CadModelViewer } from './CadModelViewer';

export {
  TtoTransportChart,
  RhacEisChart,
  CntStressStrainChart,
  AnataseCrystalViewer,
  MagnetronSputterViewer,
  HotPressAbstractViewer,
  ThermotalkersAssemblyViewer,
  CntAtomisticViewer,
  FccCopperChart,
  CadModelViewer,
};

export interface WidgetRendererProps {
  widgetId: InteractiveWidgetId;
  className?: string;
}

export const WidgetRenderer: React.FC<WidgetRendererProps> = ({ widgetId, className }) => {
  switch (widgetId) {
    case 'tto-transport':
      return React.createElement(TtoTransportChart, { className });
    case 'anatase-crystal':
      return React.createElement(AnataseCrystalViewer, { className });
    case 'magnetron-sputterer':
      return React.createElement(MagnetronSputterViewer);
    case 'hot-press-abstract':
      return React.createElement(HotPressAbstractViewer);
    case 'thermotalkers-assembly':
      return React.createElement(ThermotalkersAssemblyViewer);
    case 'rhac-eis':
      return React.createElement(RhacEisChart, { className });
    case 'cnt-stress-strain':
      return React.createElement(CntStressStrainChart, { className });
    case 'cnt-atomistic':
      return React.createElement(CntAtomisticViewer, { className });
    case 'fcc-copper-mechanics':
      return React.createElement(FccCopperChart);
    case 'cad-sandbox':
      return React.createElement(CadModelViewer, { className });
    default:
      return null;
  }
};
