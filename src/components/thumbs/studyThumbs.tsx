import * as React from 'react';
import styled from '@emotion/styled';
import { IconCheck, IconClose, IconSearch, IconEye } from 'src/components/icons';
import claudeLogo from 'src/images/claude-logo.png';
import programmersLogoDark from 'src/images/programmers-logo-dark.png';
import {
  Surface,
  Bar,
  HStack,
  VStack,
  WindowDots,
  Mono,
  Chip,
  Badge,
  StepLine,
  ArrowRightSm,
  ArrowUturnSm,
  FolderIcon,
  BellIcon,
} from './primitives';

// ============================================================
// study 글별 전용 일러스트
// 슬러그 하나당 그림 하나. 글 내용이 바뀌면 여기 그림도 같이 손본다.
// ============================================================

/** Array.from은 왜 앞에 new가 붙으면 안 되나 — new는 ✕, 그냥 호출은 ✓ */
export const ArrayFromWithoutNew: React.FC = () => (
  <Surface>
    <VStack gap={9} pad="14px">
      <HStack>
        <Chip>
          <Mono>new</Mono>
        </Chip>
        <Bar w={76} />
        <Badge>
          <IconClose size={8} strokeWidth={3} />
        </Badge>
      </HStack>
      <HStack>
        <Bar w={118} tone="soft" />
        <Badge filled>
          <IconCheck size={9} strokeWidth={3} />
        </Badge>
      </HStack>
    </VStack>
  </Surface>
);

/** 백엔드 검색·배치 디버깅 — 검색창 + 결과 중 한 줄을 잡아냄 */
export const BackendSearchBatchDebugging: React.FC = () => (
  <Surface>
    <VStack gap={8} pad="12px 14px">
      <HStack gap={6}>
        <IconSearch size={11} />
        <Bar w={118} tone="soft" />
      </HStack>
      <Bar w={142} />
      <Bar w={120} tone="accent" />
      <Bar w={132} />
    </VStack>
  </Surface>
);

const BinaryGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(8, 16px);
  gap: 5px;
  align-self: center;
`;

const BinaryCell = styled.span<{ active?: boolean; faded?: boolean }>`
  height: 16px;
  border-radius: 4px;
  background: ${({ active, faded }) =>
    active
      ? 'var(--card-accent-ink)'
      : faded
        ? 'color-mix(in srgb, var(--color-border-default) 55%, transparent)'
        : 'color-mix(in srgb, var(--card-accent-ink) 24%, transparent)'};
  outline: ${({ active }) => (active ? '2px solid color-mix(in srgb, var(--card-accent-ink) 24%, transparent)' : 'none')};
  outline-offset: 2px;
`;

const ProgrammersThumbWrap = styled.div`
  position: relative;
  width: 170px;
  height: 92px;
`;

const ProgrammersLogoPanel = styled.div`
  position: absolute;
  left: 29px;
  top: 8px;
  width: 112px;
  height: 22px;
  border-radius: 8px;
  background: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2;

  img {
    width: 103px;
    height: auto;
    display: block;
  }
`;

const ProgrammersTreeSurface = styled(Surface)`
  position: absolute;
  inset: 0;
  height: 92px;
`;

/** 이진 탐색 — 가운데 pivot을 기준으로 절반을 버리며 찾는다 */
export const BinarySearchRecursionVsWhile: React.FC = () => (
  <Surface>
    <VStack gap={10} pad="13px 14px">
      <HStack gap={8} style={{ justifyContent: 'center' }}>
        <Chip>
          <Mono size={8}>left</Mono>
        </Chip>
        <Bar w={58} tone="soft" />
        <Chip filled>
          <Mono size={8} style={{ color: 'inherit' }}>
            mid
          </Mono>
        </Chip>
        <Bar w={40} tone="accent" />
      </HStack>
      <BinaryGrid>
        {Array.from({ length: 8 }, (_, index) => (
          <BinaryCell key={index} faded={index < 4} active={index === 6} />
        ))}
      </BinaryGrid>
      <HStack gap={6} style={{ justifyContent: 'center', color: 'var(--card-accent-ink)' }}>
        <ArrowRightSm size={11} />
        <Bar w={82} tone="accent" />
      </HStack>
    </VStack>
  </Surface>
);

/** 타겟 넘버 DFS — + / - 선택이 두 갈래로 뻗는 재귀 탐색 트리 */
export const ProgrammersTargetNumberDfs: React.FC = () => (
  <ProgrammersThumbWrap>
    <ProgrammersLogoPanel>
      <img src={programmersLogoDark} alt="" />
    </ProgrammersLogoPanel>
    <ProgrammersTreeSurface>
      <svg width="170" height="92" viewBox="0 0 170 92" fill="none" aria-hidden>
        <g stroke="var(--color-border-strong)" strokeWidth="1.4" strokeLinecap="round">
          <path d="M85 42L55 60" />
          <path d="M85 42L115 60" />
          <path d="M55 60L40 76" />
          <path d="M55 60L70 76" />
          <path d="M115 60L100 76" />
          <path d="M115 60L130 76" />
        </g>

        <g fontFamily="var(--font-mono)" fontSize="8" fontWeight="700" textAnchor="middle">
          <circle cx="85" cy="42" r="8" fill="var(--color-text-primary)" />
          <text x="85" y="45" fill="var(--color-bg-card)">
            0
          </text>

          {[
            { x: 55, label: '+1' },
            { x: 115, label: '-1' },
          ].map(({ x, label }) => (
            <g key={x}>
              <rect x={x - 12} y="53" width="24" height="14" rx="7" fill="var(--color-bg-card)" stroke="var(--color-text-primary)" />
              <text x={x} y="63" fill="var(--color-text-primary)">
                {label}
              </text>
            </g>
          ))}

          {[
            { x: 40, label: '+3' },
            { x: 70, label: '-1' },
            { x: 100, label: '+1' },
            { x: 130, label: '-3' },
          ].map(({ x, label }) => (
            <g key={x}>
              <rect x={x - 11} y="73" width="22" height="11" rx="5.5" fill="var(--color-bg-card)" stroke="var(--color-text-primary)" />
              <text x={x} y="81" fill="var(--color-text-primary)">
                {label}
              </text>
            </g>
          ))}
        </g>
      </svg>
    </ProgrammersTreeSurface>
  </ProgrammersThumbWrap>
);

const ClaudeWordmark = styled.div`
  position: relative;
  width: 170px;
  height: 92px;
  overflow: hidden;

  img {
    position: absolute;
    left: 50%;
    top: 50%;
    width: 170px;
    height: 170px;
    display: block;
    filter: brightness(0) invert(1);
    transform: translate(-50%, -50%);
  }
`;

export const ClaudeKoreanLanguageRule: React.FC = () => (
  <ClaudeWordmark>
    <img src={claudeLogo} alt="" />
  </ClaudeWordmark>
);

/** 공통 로직 추출 — 두 모듈에서 공통 블록을 위로 뽑아낸다 */
const LiftedBlock = styled.div`
  align-self: center;
  display: flex;
  align-items: center;
  gap: 5px;
`;

export const ExtractingCommonLogic: React.FC = () => (
  <Surface>
    <VStack gap={8} pad="12px 14px">
      <LiftedBlock>
        <Bar w={44} tone="accent" />
      </LiftedBlock>
      <LiftedBlock style={{ transform: 'rotate(-90deg)', color: 'var(--card-accent-ink)' }}>
        <ArrowRightSm size={11} />
      </LiftedBlock>
      <HStack gap={10}>
        <VStack gap={5} pad="0">
          <Bar w={64} />
          <Bar w={52} tone="soft" />
          <Bar w={58} />
        </VStack>
        <VStack gap={5} pad="0">
          <Bar w={64} />
          <Bar w={52} tone="soft" />
          <Bar w={58} />
        </VStack>
      </HStack>
    </VStack>
  </Surface>
);

/** 파일 전송 프로토콜 — 두 서버 사이를 오가는 화살표 */
const ServerBox = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 8px;
  border: 1px solid var(--card-accent-ink);
  border-radius: var(--radius-sm);
`;

export const FileTransferProtocols: React.FC = () => (
  <Surface>
    <HStack gap={10} style={{ padding: '14px' }}>
      <ServerBox>
        <Bar w={28} tone="soft" />
        <Bar w={28} tone="soft" />
      </ServerBox>
      <VStack gap={5} pad="0" style={{ alignItems: 'center', color: 'var(--card-accent-ink)' }}>
        <ArrowRightSm />
        <span style={{ transform: 'rotate(180deg)', display: 'inline-flex' }}>
          <ArrowRightSm />
        </span>
      </VStack>
      <ServerBox>
        <Bar w={28} tone="soft" />
        <Bar w={28} tone="soft" />
      </ServerBox>
    </HStack>
  </Surface>
);

/** 멱등성 키 UUID — 같은 요청 두 번, 결과는 하나 */
export const IdempotencyKeyUuid: React.FC = () => (
  <Surface>
    <VStack gap={8} pad="12px 14px">
      <HStack>
        <Chip>
          <Mono>key</Mono>
        </Chip>
        <Bar w={62} tone="soft" />
        <span style={{ color: 'var(--card-accent-ink)', display: 'inline-flex' }}>
          <ArrowRightSm size={10} />
        </span>
        <Badge filled>
          <IconCheck size={9} strokeWidth={3} />
        </Badge>
      </HStack>
      <HStack>
        <Chip>
          <Mono>key</Mono>
        </Chip>
        <Bar w={62} tone="soft" />
        <span style={{ color: 'var(--color-border-strong)', display: 'inline-flex' }}>
          <ArrowRightSm size={10} />
        </span>
        <Badge>
          <IconClose size={8} strokeWidth={3} />
        </Badge>
      </HStack>
    </VStack>
  </Surface>
);

/** Linked List 뒤에서 k번째 노드 — slow/fast 포인터 간격 유지 */
export const LinkedListKthNodeFromLast: React.FC = () => (
  <Surface>
    <svg width="170" height="92" viewBox="0 0 170 92" fill="none" aria-hidden>
      <defs>
        <marker id="linked-list-arrow" markerWidth="5" markerHeight="5" refX="4.4" refY="2.5" orient="auto" markerUnits="strokeWidth">
          <path d="M0 0L5 2.5L0 5Z" fill="var(--card-accent-ink)" />
        </marker>
      </defs>
      <g color="var(--card-accent-ink)">
        <path
          d="M50 35H65"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.7"
          markerEnd="url(#linked-list-arrow)"
        />
        <path
          d="M102 35H119"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.7"
          markerEnd="url(#linked-list-arrow)"
        />
      </g>

      {[34, 84, 134].map((cx, index) => (
        <g key={cx}>
          <circle
            cx={cx}
            cy="35"
            r="15"
            fill={index === 1 ? 'var(--card-accent-ink)' : 'var(--card-accent-surface)'}
            stroke="var(--card-accent-ink)"
            strokeWidth="1.5"
          />
          <text
            x={cx}
            y="39"
            textAnchor="middle"
            fontFamily="var(--font-mono)"
            fontSize="11"
            fontWeight="700"
            fill={index === 1 ? 'var(--color-bg-card)' : 'var(--card-accent-ink)'}
          >
            {[6, 7, 8][index]}
          </text>
        </g>
      ))}

      <g fontFamily="var(--font-mono)" fontSize="9" fontWeight="700">
        <path d="M84 54V64" stroke="var(--card-accent-ink)" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M80 60L84 64L88 60" stroke="var(--card-accent-ink)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="64" y="67" width="40" height="14" rx="7" fill="var(--card-accent-surface)" />
        <text x="84" y="77" textAnchor="middle" fill="var(--card-accent-ink)">
          slow
        </text>

        <path d="M134 54V64" stroke="var(--color-border-strong)" strokeWidth="1.6" strokeLinecap="round" />
        <path
          d="M130 60L134 64L138 60"
          stroke="var(--color-border-strong)"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="115" y="67" width="38" height="14" rx="7" fill="var(--color-bg-subtle)" />
        <text x="134" y="77" textAnchor="middle" fill="var(--color-text-tertiary)">
          fast
        </text>
      </g>
    </svg>
  </Surface>
);

/** JPA 엔티티 vs Value Object — ID 있는 카드와 없는 카드 */
export const JpaEntityValueObject: React.FC = () => (
  <Surface>
    <HStack gap={10} style={{ padding: '13px 14px', alignItems: 'stretch' }}>
      <VStack gap={5} pad="8px" style={{ border: '1px solid var(--card-accent-ink)', borderRadius: 6 }}>
        <Chip filled>
          <Mono size={8}>ID</Mono>
        </Chip>
        <Bar w={44} />
        <Bar w={36} />
      </VStack>
      <VStack gap={5} pad="8px" style={{ border: '1px dashed var(--color-border-strong)', borderRadius: 6 }}>
        <Bar w={44} tone="soft" />
        <Bar w={44} />
        <Bar w={36} />
      </VStack>
    </HStack>
  </Surface>
);

/** 최소 배포 QA 파이프라인 — 빌드 ✓ → 검수(눈) → 배포 대기 */
export const MinimumDeploymentQaPipeline: React.FC = () => (
  <Surface>
    <HStack gap={0} style={{ padding: '16px 14px', justifyContent: 'center' }}>
      <Badge>
        <IconCheck size={9} strokeWidth={2.6} />
      </Badge>
      <StepLine done />
      <Badge filled size={17}>
        <IconEye size={11} strokeWidth={2.2} />
      </Badge>
      <StepLine />
      <Badge style={{ borderStyle: 'dashed' }} />
    </HStack>
  </Surface>
);

/** Next.js 입문 — 주소창과 파일 기반 라우트 */
export const NextjsIntroForReactDevs: React.FC = () => (
  <Surface>
    <WindowDots />
    <VStack gap={7} pad="10px 14px 12px">
      <Chip>
        <Mono size={8}>/pages</Mono>
      </Chip>
      <HStack gap={6} style={{ paddingLeft: 10 }}>
        <FolderIcon size={10} />
        <Bar w={88} tone="soft" />
      </HStack>
      <HStack gap={6} style={{ paddingLeft: 10 }}>
        <FolderIcon size={10} />
        <Bar w={108} />
      </HStack>
    </VStack>
  </Surface>
);

/** React Concurrent Mode — 긴 작업을 제치고 끼어드는 우선 작업 */
export const ReactConcurrentMode: React.FC = () => (
  <Surface>
    <VStack gap={9} pad="14px">
      <HStack gap={4}>
        <Bar w={70} />
        <Bar w={56} style={{ opacity: 0.35 }} />
      </HStack>
      <HStack gap={4} style={{ paddingLeft: 30 }}>
        <Bar w={92} tone="accent" />
        <span style={{ color: 'var(--card-accent-ink)', display: 'inline-flex' }}>
          <ArrowRightSm size={10} />
        </span>
      </HStack>
      <HStack gap={4}>
        <Bar w={122} style={{ opacity: 0.35 }} />
      </HStack>
    </VStack>
  </Surface>
);

/** React.memo comparator vs useMemo — 두 값을 비교하는 저울 */
export const ReactMemoComparatorVsUsememo: React.FC = () => (
  <Surface>
    <HStack gap={9} style={{ padding: '14px', justifyContent: 'center' }}>
      <VStack gap={5} pad="0">
        <Bar w={44} tone="soft" />
        <Bar w={44} />
      </VStack>
      <Badge filled size={17}>
        <Mono size={9} style={{ color: 'inherit' }}>
          =
        </Mono>
      </Badge>
      <VStack gap={5} pad="0">
        <Bar w={44} tone="soft" />
        <Bar w={44} />
      </VStack>
    </HStack>
  </Surface>
);

/** Spring 백엔드 코드 흐름 읽기 — 컨트롤러→서비스→리포지토리 계단 */
export const ReadingSpringBackendCodeFlow: React.FC = () => (
  <Surface>
    <VStack gap={7} pad="12px 14px">
      <Bar w={110} tone="accent" />
      <HStack gap={5} style={{ paddingLeft: 14 }}>
        <span style={{ color: 'var(--card-accent-ink)', display: 'inline-flex' }}>
          <ArrowRightSm size={9} />
        </span>
        <Bar w={96} tone="soft" />
      </HStack>
      <HStack gap={5} style={{ paddingLeft: 28 }}>
        <span style={{ color: 'var(--card-accent-ink)', display: 'inline-flex' }}>
          <ArrowRightSm size={9} />
        </span>
        <Bar w={82} />
      </HStack>
    </VStack>
  </Surface>
);

/** 정렬 비교 — 현재 값이 들려서 왼쪽 정렬 영역으로 끼어드는 순간 */
const SortRow = styled.div`
  display: flex;
  align-items: flex-end;
  gap: 6px;
  align-self: center;
`;

const SortCol = styled.span<{ h: number; tone?: 'accent' | 'soft' | 'muted' }>`
  width: 15px;
  height: ${({ h }) => h}px;
  border-radius: 4px;
  background: ${({ tone = 'muted' }) =>
    tone === 'accent'
      ? 'var(--card-accent-ink)'
      : tone === 'soft'
        ? 'color-mix(in srgb, var(--card-accent-ink) 30%, transparent)'
        : 'var(--color-border-default)'};
`;

export const SortingAlgorithmComparison: React.FC = () => (
  <Surface>
    <VStack gap={9} pad="12px 14px">
      <HStack gap={6} style={{ alignSelf: 'center', color: 'var(--card-accent-ink)' }}>
        <span style={{ transform: 'scaleX(-1)', display: 'inline-flex' }}>
          <ArrowRightSm size={10} />
        </span>
        <Bar w={64} tone="soft" />
      </HStack>
      <SortRow>
        <SortCol h={12} tone="soft" />
        <SortCol h={22} tone="soft" />
        <SortCol h={26} tone="soft" />
        <SortCol h={18} tone="accent" style={{ transform: 'translateY(-8px)' }} />
        <SortCol h={38} />
      </SortRow>
    </VStack>
  </Surface>
);

/** 시간 복잡도 - 약수 짝이 √n에서 접히는 모양. 왼쪽만 확인하면 오른쪽은 따라온다 */
const DivisorPair = styled.div`
  display: flex;
  align-items: center;
  gap: 5px;
  font-family: var(--font-mono);
  font-size: 9px;
  font-weight: var(--fw-bold);
  color: var(--color-text-tertiary);
`;

const FoldLine = styled.span`
  align-self: stretch;
  width: 2px;
  background: var(--card-accent-ink);
  border-radius: 1px;
`;

export const TimeComplexityFromConstraints: React.FC = () => (
  <Surface>
    <HStack gap={8} style={{ padding: '12px 14px', justifyContent: 'center' }}>
      <VStack gap={5} pad="0" style={{ alignItems: 'flex-end' }}>
        {[
          [1, 36],
          [2, 18],
          [3, 12],
        ].map(([small, big]) => (
          <DivisorPair key={small}>
            <Mono size={9}>{small}</Mono>
            <Bar w={14} tone="accent" />
            <Mono size={9} tone="muted">
              {big}
            </Mono>
          </DivisorPair>
        ))}
      </VStack>
      <FoldLine />
      <VStack gap={6} pad="0">
        <Chip filled>
          <Mono size={8} style={{ color: 'inherit' }}>
            √n
          </Mono>
        </Chip>
        <Bar w={30} tone="soft" />
        <Bar w={22} />
      </VStack>
    </HStack>
  </Surface>
);

/** Spring Boot 아키텍처 기초 — 계층 슬래브 3단 */
const Slab = styled.div<{ tone?: 'accent' | 'soft' | 'muted' }>`
  height: 14px;
  border-radius: 4px;
  background: ${({ tone = 'muted' }) =>
    tone === 'accent'
      ? 'var(--card-accent-ink)'
      : tone === 'soft'
        ? 'color-mix(in srgb, var(--card-accent-ink) 30%, transparent)'
        : 'var(--color-border-default)'};
`;

export const SpringBootArchitectureBasics: React.FC = () => (
  <Surface>
    <VStack gap={6} pad="13px 14px">
      <Slab tone="accent" style={{ width: 96, alignSelf: 'center' }} />
      <Slab tone="soft" style={{ width: 118, alignSelf: 'center' }} />
      <Slab style={{ width: 140, alignSelf: 'center' }} />
    </VStack>
  </Surface>
);

/** Spring Boot 백엔드 구조 — 패키지 폴더 트리 */
export const SpringBootBackendStructure: React.FC = () => (
  <Surface>
    <VStack gap={6} pad="12px 14px">
      <HStack gap={6} style={{ color: 'var(--card-accent-ink)' }}>
        <FolderIcon />
        <Bar w={92} tone="soft" />
      </HStack>
      <HStack gap={6} style={{ paddingLeft: 14, color: 'var(--card-accent-ink)' }}>
        <FolderIcon size={10} />
        <Bar w={108} />
      </HStack>
      <HStack gap={6} style={{ paddingLeft: 14, color: 'var(--card-accent-ink)' }}>
        <FolderIcon size={10} />
        <Bar w={84} />
      </HStack>
    </VStack>
  </Surface>
);

/** 언더스코어 prefix 관례 — _파일은 숨긴다 */
export const UnderscorePrefixConvention: React.FC = () => (
  <Surface>
    <VStack gap={7} pad="12px 14px">
      <HStack gap={6}>
        <Bar w={118} />
      </HStack>
      <HStack gap={6}>
        <Chip filled>
          <Mono size={9} style={{ transform: 'translateY(-2px)' }}>
            _
          </Mono>
        </Chip>
        <Bar w={86} tone="soft" />
        <span style={{ color: 'var(--color-text-tertiary)', display: 'inline-flex' }}>
          <IconClose size={8} strokeWidth={2.6} />
        </span>
      </HStack>
      <HStack gap={6}>
        <Bar w={104} />
      </HStack>
    </VStack>
  </Surface>
);

/** 웹 접근성 a11y — 포커스 링이 걸린 버튼 */
const FocusButton = styled.span`
  width: 64px;
  height: 22px;
  border-radius: 7px;
  background: var(--card-accent-ink);
  outline: 2px solid var(--card-accent-ink);
  outline-offset: 2px;
  margin: 3px;
`;

export const WebAccessibilityA11y: React.FC = () => (
  <Surface>
    <WindowDots />
    <VStack gap={8} pad="12px 14px">
      <Bar w={100} />
      <Bar w={130} />
      <FocusButton />
    </VStack>
  </Surface>
);

/** 이벤트 전파 — 캡처는 모든 이벤트가 지나고, scroll은 버블 단계가 없다 */
export const EventPropagationCaptureBubble: React.FC = () => (
  <Surface>
    <VStack gap={8} pad="12px 14px">
      <HStack>
        <Mono size={11}>↓</Mono>
        <Bar w={92} tone="soft" />
        <Mono size={8} tone="muted">capture</Mono>
      </HStack>
      <HStack>
        <Chip filled>
          <Mono size={8}>target</Mono>
        </Chip>
        <Bar w={66} tone="accent" />
      </HStack>
      <HStack>
        <Mono size={11} tone="muted">↑</Mono>
        <Bar w={92} />
        <Badge>
          <IconClose size={8} strokeWidth={3} />
        </Badge>
      </HStack>
    </VStack>
  </Surface>
);

/** rAF 스로틀 — 고빈도 이벤트 점들 중 프레임당 마지막 하나만 처리 */
const EventDot = styled.span<{ active?: boolean }>`
  width: 8px;
  height: 8px;
  border-radius: var(--radius-full);
  flex-shrink: 0;
  background: ${({ active }) =>
    active ? 'var(--card-accent-ink)' : 'color-mix(in srgb, var(--card-accent-ink) 24%, transparent)'};
`;

export const RafThrottleHighFrequencyEvents: React.FC = () => (
  <Surface>
    <VStack gap={9} pad="13px 14px">
      <HStack gap={5}>
        <EventDot />
        <EventDot />
        <EventDot />
        <EventDot />
        <EventDot />
        <EventDot active />
      </HStack>
      <HStack gap={6}>
        <StepLine done w={28} />
        <Chip filled>
          <Mono size={8}>rAF</Mono>
        </Chip>
        <StepLine w={28} />
      </HStack>
      <HStack>
        <Bar w={80} tone="accent" />
        <Mono size={8} tone="muted">1/frame</Mono>
      </HStack>
    </VStack>
  </Surface>
);

/** 스택·큐·해시 — 해시 슬롯 하나에 체인이 매달린 그림 */
export const StackQueueHashFromScratch: React.FC = () => (
  <Surface>
    <VStack gap={9} pad="13px 14px">
      <HStack gap={6}>
        <Chip>
          <Mono size={8}>LIFO</Mono>
        </Chip>
        <Chip>
          <Mono size={8}>FIFO</Mono>
        </Chip>
        <Chip filled>
          <Mono size={8}>hash</Mono>
        </Chip>
      </HStack>
      <BinaryGrid>
        {Array.from({ length: 8 }, (_, index) => (
          <BinaryCell key={index} active={index === 3} />
        ))}
      </BinaryGrid>
      <HStack gap={6} style={{ color: 'var(--card-accent-ink)' }}>
        <Bar w={44} tone="accent" />
        <ArrowRightSm size={11} />
        <Bar w={44} tone="soft" />
      </HStack>
    </VStack>
  </Surface>
);

/** Aho-Corasick — 여러 키워드를 텍스트 한 번의 스캔으로 찾기 */
export const AhoCorasickMultiKeywordMatching: React.FC = () => (
  <Surface>
    <VStack gap={9} pad="14px">
      <HStack gap={5}>
        <Chip>
          <Mono size={8}>he</Mono>
        </Chip>
        <Chip>
          <Mono size={8}>she</Mono>
        </Chip>
        <Chip>
          <Mono size={8}>his</Mono>
        </Chip>
        <Chip filled>
          <Mono size={8}>+N</Mono>
        </Chip>
      </HStack>
      <span style={{ color: 'var(--card-accent-ink)', display: 'inline-flex', transform: 'rotate(90deg)' }}>
        <ArrowRightSm size={11} />
      </span>
      <HStack gap={5}>
        <Bar w={34} tone="soft" />
        <Bar w={26} tone="accent" />
        <Bar w={40} tone="soft" />
        <Bar w={22} tone="accent" />
      </HStack>
    </VStack>
  </Surface>
);

/** FCM 웹 푸시 (1) — 알림 허용 후 토큰 발급 */
export const FcmWebPush1FirebaseToken: React.FC = () => (
  <Surface>
    <VStack gap={8} pad="12px 14px">
      <HStack>
        <span style={{ color: 'var(--card-accent-ink)', display: 'inline-flex' }}>
          <BellIcon size={16} />
        </span>
        <Bar w={56} tone="soft" />
        <Badge filled>
          <IconCheck size={9} strokeWidth={3} />
        </Badge>
      </HStack>
      <HStack>
        <Chip filled>
          <Mono>token</Mono>
        </Chip>
        <span style={{ color: 'var(--card-accent-ink)', display: 'inline-flex' }}>
          <ArrowRightSm size={10} />
        </span>
        <Bar w={48} tone="accent" />
      </HStack>
    </VStack>
  </Surface>
);

/** FCM 웹 푸시 (2) — 화면을 볼 때와 아닐 때 두 갈래 */
export const FcmWebPush2ForegroundBackground: React.FC = () => (
  <Surface>
    <VStack gap={8} pad="12px 14px">
      <HStack>
        <Chip>
          <Mono>page</Mono>
        </Chip>
        <span style={{ color: 'var(--card-accent-ink)', display: 'inline-flex' }}>
          <ArrowRightSm size={10} />
        </span>
        <span style={{ color: 'var(--card-accent-ink)', display: 'inline-flex' }}>
          <BellIcon size={14} />
        </span>
        <Bar w={34} tone="soft" />
      </HStack>
      <HStack>
        <Chip filled>
          <Mono>sw</Mono>
        </Chip>
        <span style={{ color: 'var(--card-accent-ink)', display: 'inline-flex' }}>
          <ArrowRightSm size={10} />
        </span>
        <span style={{ color: 'var(--card-accent-ink)', display: 'inline-flex' }}>
          <BellIcon size={14} />
        </span>
        <Bar w={34} tone="accent" />
      </HStack>
    </VStack>
  </Surface>
);
