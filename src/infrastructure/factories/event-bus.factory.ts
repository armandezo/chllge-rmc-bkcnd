import { flags } from '../../shared/env';
import { SnsEventBus } from '../events/sns-event-bus.service';
import type { EventBus } from '../../domain/services/event-bus.service';

export const makeEventBus = (): EventBus | undefined => {
  if (!flags.USE_MEMORY && flags.USE_PIPELINE) return new SnsEventBus();
  return undefined;
};
