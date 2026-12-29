import {CardName} from '../cards/CardName';
import {CARD_COST} from '../constants';

type StartingCorporation = {
  name: CardName;
  startingMegaCredits?: number;
  cardCost?: number;
};

/** Shared by setup, bots and payment. Luna's titanium is spendable but isn't cash. */
export function startingCorporationBudget(cards: ReadonlyArray<StartingCorporation>, defaultCardCost: number = CARD_COST) {
  const total = cards.reduce((amount, card) => amount + (card.startingMegaCredits ?? 0), 0);
  return {
    megacredits: cards.length === 2 ? Math.floor(total / 2) : total,
    cardCost: cards.length ? Math.min(...cards.map((card) => card.cardCost ?? defaultCardCost)) : defaultCardCost,
    titaniumCredit: cards.some((card) => card.name === CardName.LUNA_TRADE_FEDERATION) ? 20 : 0,
  };
}
