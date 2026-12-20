import { Overview } from './Overview';
import { UnderstandBrief } from './UnderstandBrief';
import { RolePlay } from './RolePlay';
import { DataAudit } from './DataAudit';
import { DeskResearch } from './DeskResearch';
import { FallingBehindTest } from './FallingBehindTest';
import { AiCritics } from './AiCritics';

export const tabs = [
  { label: "Overview", Content: Overview },
  { label: "Understand the brief", Content: UnderstandBrief },
  { label: "Role-play", Content: RolePlay },
  { label: "Data audit", Content: DataAudit },
  { label: "Desk research and patterns", Content: DeskResearch },
  { label: "Test \"falling behind\"", Content: FallingBehindTest },
  { label: "AI critics", Content: AiCritics },
];
