import { GameCatalogItem, QuestionItem } from '../types/game';
import { pickRandomQuestions } from './questionUtils';
import { getBahasaBank } from './questionsBahasa';
import { getMathBank } from './questionsMath';
import { getKnowledgeBank } from './questionsKnowledge';

export function generateQuestionsForSession(
  game: GameCatalogItem,
  levelNumber: number
): QuestionItem[] {
  const lvl = Math.min(5, Math.max(1, levelNumber)) as 1 | 2 | 3 | 4 | 5;

  const bank =
    game.category === 'bahasa'
      ? getBahasaBank(game.id, lvl)
      : game.category === 'matematika'
        ? getMathBank(game.id, lvl)
        : getKnowledgeBank(game.id, lvl);

  if (bank && bank.length > 0) {
    return pickRandomQuestions(bank, 10);
  }

  // Fallback safeguard using category default if an unknown ID is ever passed
  const fallback =
    game.category === 'bahasa'
      ? getBahasaBank('tebak-gambar', lvl)
      : game.category === 'matematika'
        ? getMathBank('tantangan-matematika', lvl)
        : getKnowledgeBank('hewan-habitat', lvl);

  return pickRandomQuestions(fallback || [], 10);
}
