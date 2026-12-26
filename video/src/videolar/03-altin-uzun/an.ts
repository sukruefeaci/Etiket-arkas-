import {isaretci, type Zaman} from '../../ortak/hareket';
import veri from '../../../videolar/03-altin-uzun/zaman.json';

export const zaman = veri as Zaman;
export const an = isaretci(zaman);
export const V = '03-altin-uzun';
