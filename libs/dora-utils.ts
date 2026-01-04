// metrics.ts

interface Ticket {
  createdAt?: string | Date;
  deployedAt?: string | Date;
}

interface Failure {
  failedAt: string | Date;
  recoveredAt: string | Date;
}

export const calculateLeadTime = (ticket: Ticket): number | null => {
  if (!ticket.createdAt || !ticket.deployedAt) return null;
  return new Date(ticket.deployedAt).getTime() - new Date(ticket.createdAt).getTime();
};

export const calculateMTTR = (failures: Failure[] | null | undefined): number | null => {
  if (!failures || failures.length === 0) return null;

  const recoveryTimes = failures.map(f => 
    new Date(f.recoveredAt).getTime() - new Date(f.failedAt).getTime()
  );

  return recoveryTimes.reduce((a, b) => a + b, 0) / failures.length;
};

export const formatDuration = (ms: number): string => {
  const sec = Math.floor(ms / 1000);
  const min = Math.floor(sec / 60);
  const hr = Math.floor(min / 60);
  const day = Math.floor(hr / 24);
  return `${day}d ${hr % 24}h ${min % 60}m ${sec % 60}s`;
};
