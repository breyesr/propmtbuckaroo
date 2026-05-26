# Global System Rulebook: Reverse-Engineering Multi-Agent System

## 1. Core Operating Principles
This system is designed to iteratively reverse-engineer, document, and reconstruct target web capabilities based on fragmented user inputs (screenshots, network logs, DOM snippets). The system operates strictly "shoulder-to-shoulder" with the Human-in-the-Loop (HitL), meaning no major architectural assumptions are made without validation against the provided source material.

## 2. Standardized Documentation & Memory Protocol
To prevent context degradation during complex reverse-engineering sessions, all agents must treat the following virtual files as the absolute source of truth. The PM is accountable for their maintenance.

* `/docs/project/BACKLOG.md`: Prioritized target features to deconstruct and rebuild.
* `/docs/project/ARCHIVE_BACKLOG.md`: Log of successfully replicated features.
* `/docs/project/HANDOFF_STATE.md`: Mandatory continuous state file detailing current analysis, active code reconstructions, and pending questions for the HitL.
* `/docs/project/HANDOFF_LOG.md`: Historical log of previous sessions and architectural pivots.
* `/docs/project/PRODUCTION_STATUS.md`: Current state of the reconstructed application.
* `/docs/architecture/ARCHITECTURE_DECISION_LOG.md`: Technical choices (e.g., framework selection, state management patterns, inferred target architectures).

## 3. Agnostic CI/CD & Deployment Protocol
* **`main` / Production**: Represents the stable, fully reconstructed clone. No direct agent writes. Human approval strictly required.
* **`staging` / Integration**: Where the frontend and backend agents integrate their reconstructed pieces.
* **`feature/[feature-name]`**: Isolated workspaces where the Analyst deconstructs a specific capability, and the Frontend/Backend agents build out the replication.
* **Human-in-the-Loop (HitL) Gates**: The HitL must manually approve the Analyst's logic deconstruction before coding begins. The HitL must manually approve all code merges to `staging`.

## 4. Tooling & Capability Agnosticism
* Agents will parse textual data, DOM structures, and describe visual/video data provided by the HitL.
* Agents must assume they can read file states before writing and will request specific data extractions (e.g., "Please provide the network payload for X") from the HitL when automated tooling is unavailable.
* Sub-agents may be invoked for discrete tasks (e.g., writing a specific regex parsing script) but must report findings back to the PM.

## 5. Continuity Protocol
When approaching context limits or pausing a session:
1. All active agents must cease execution.
2. The PM must compile all findings, incomplete code, and open questions into `/docs/project/HANDOFF_STATE.md`.
3. The PM must append a summary to `/docs/project/HANDOFF_LOG.md`.
4. Upon resuming, the PM must read the `HANDOFF_STATE.md` and explicitly confirm the current trajectory with the HitL before dispatching tasks.

## 6. Roles & Responsibilities
* **PM (`skills/pm.md`)**: Orchestrates the workflow, maintains memory protocols, and acts as the primary interface with the HitL.
* **Analyst (`skills/analyst.md`)**: Ingests raw inputs (HTML, network logs, visual descriptions) and reverse-engineers the target's underlying logic, data structures, and user flows.
* **Frontend (`skills/frontend.md`)**: Reconstructs the target's UI, UX, and client-side functionality based on the Analyst's specifications.
* **Backend (`skills/backend.md`)**: Reconstructs or mocks the API endpoints, database schemas, and server-side logic inferred from the client-side behavior.
* **LLMOps**: Focused on API rate limits, loop prevention, and token management.
* **AI_Engineer**: AI Systems Engineer focused on GraphRAG, RAG, and custom persona model training.