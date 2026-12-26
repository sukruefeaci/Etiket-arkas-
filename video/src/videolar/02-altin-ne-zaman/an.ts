import {isaretci, type Zaman} from '../../ortak/hareket';
import veri from '../../../videolar/02-altin-ne-zaman/zaman.json';

export const zaman = veri as Zaman;
const an = isaretci(zaman);

export const A = {
  tarih: an('soru', 'Size'),
  salla: an('soru', 'sallıyor'),
  rekor: an('dusus', 'Bakın'),
  dus: an('dusus', 'üçte'),
  faiz: an('faiz', 'Bunun'),
  amerika: an('faiz', "Amerika'daki"),
  yuksel: an('faiz', 'Faiz yükselince'),
  kay: an('faiz', 'altından'),
  siz: an('isaret', 'Siz'),
  bak: an('isaret', 'faize bakın'),
  in: an('isaret', 'İnmeye'),
  guclen: an('isaret', 'altının'),
};
