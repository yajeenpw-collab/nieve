import { cgbseClass10HindiChapter1Content } from '../cgbseClass10HindiCh1Data';
import { TextbookQAChapterModule } from './types';

export const chapterModule: TextbookQAChapterModule = {
  board: 'cgbse',
  gradeId: 'cgbse-g10',
  subjectId: 'cgbse-g10-hin',
  chapterId: cgbseClass10HindiChapter1Content.chapterId,
  title: cgbseClass10HindiChapter1Content.chapterTitle,
  subtitle: cgbseClass10HindiChapter1Content.poet
    ? `कवि: ${cgbseClass10HindiChapter1Content.poet}`
    : undefined,
  mode: 'textbook-qa',
  poet: cgbseClass10HindiChapter1Content.poet,
  content: cgbseClass10HindiChapter1Content,
};

export default chapterModule;
