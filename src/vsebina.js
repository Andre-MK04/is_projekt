import dez from '../gradivo/dez.jpg'
import cvetje from '../gradivo/cvetje.jpg'
import ples from '../gradivo/ples.jpg'
import jama from '../gradivo/jama.jpg'
import glasba from '../gradivo/glasba.jpg'

export const galerija = [
  { slika: dez, naslov: 'Rain Room', avtor: 'Random International, 2012', opis: 'Obiskovalci stojijo med osvetljenimi curki dežja.' },
  { slika: ples, naslov: 'Mortal Engine', avtor: 'Chunky Move, 2008', opis: 'Svetlobne črte se ukrivijo ob telesu plesalca.' },
  { slika: glasba, naslov: 'Reactable', avtor: 'Reactable Systems', opis: 'Roke premikajo module po modro osvetljeni glasbeni mizi.' }
]

export const poglavja = [
  {
    id: 'likovna', naslov: 'Likovna umetnost', minute: 5, slika: cvetje,
    opis: 'Prostor z digitalnimi projekcijami pisanih cvetov.',
    uvod: 'Predstavljaj si, da stopiš pod slap dežja in ostaneš suh. Kaj mora prostor vedeti o tebi, da se to zgodi?',
    delo: 'Rain Room',
    razlaga: 'V instalaciji skupine Random International 3D-kamere spremljajo položaj obiskovalca. Program izbere šobe nad njim in zapre njihove ventile. Okoli človeka še vedno dežuje. Z vsakim korakom preizkuša, ali bo sistem dovolj hitro zaznal njegovo novo lego.',
    primer: 'Flowers and People',
    besedilo: 'V delu kolektiva teamLab se na stenah in tleh razrašča digitalno cvetje. Ko obiskovalec miruje, okoli njega zacvetijo nove rože. Ko se premakne ali se jih dotakne, se cvetovi razpršijo. Tudi odločitev, da obstaneš, spremeni podobo, ki jo vidijo drugi.',
    vhod: 'Položaj človeka', obdelava: 'Izbor bližnjih šob', odziv: 'Suh prostor pod šobami',
    vprasanje: 'V prostoru se brez obiskovalcev predvaja vedno enak posnetek cvetenja. Je podoba odzivna?',
    moznosti: ['Da, ker se cvetovi premikajo.', 'Ne, ker obiskovalec ne vpliva na cvetenje.'],
    pravilen: 1, pojasnilo: 'Gibanje na posnetku bi ostalo enako tudi ob drugačnem ravnanju obiskovalca.'
  },
  {
    id: 'ples', naslov: 'Ples', minute: 4, slika: ples, opis: galerija[1].opis,
    uvod: 'Plesalka iztegne roko in čez oder se razlije svetloba. Kako bi ugotovil, ali svetloba res sledi roki?',
    delo: 'Mortal Engine',
    razlaga: 'V predstavi skupine Chunky Move šest plesalcev nastopa na nagnjenem odru. Sistem za sledenje zazna njihove premike. Programska oprema Friederja Weissa te podatke sproti pretvarja v projekcije, ki telo osvetlijo in navidezno podaljšajo.',
    primer: 'Ko svetloba postane partner',
    besedilo: 'Koreograf Gideon Obarzanek lahko isti gib poveže z različnimi odzivi. Če svetlobna sled za telesom počasi ugaša, gledalec še nekaj časa vidi pot, ki jo je plesalec že prehodil. Če svetloba takoj izgine, opazi predvsem trenutni položaj. Takšno povezavo med gibom in učinkom imenujemo preslikava.',
    vhod: 'Premik plesalca', obdelava: 'Sledenje gibu', odziv: 'Projekcija ob telesu',
    vprasanje: 'Plesalka izvede gib sekundo pozneje. Kaj bi pokazalo, da ji projekcija sledi?',
    moznosti: ['Tudi projekcija se premakne pozneje.', 'Projekcija se premakne ob prvotnem času.'],
    pravilen: 0, pojasnilo: 'Če se spremeni čas giba, se pri neposrednem sledenju spremeni tudi čas odziva.',
    youtube: 'CHKLr_pvj2I'
  },
  {
    id: 'glasba', naslov: 'Glasba', minute: 6, slika: glasba, opis: galerija[2].opis,
    uvod: 'Kaj se zgodi, če na koncertu ni izvajalcev, občinstvo pa stopi med glasbila?',
    delo: 'Cave of Sounds', fotografija: jama, alt: 'Obiskovalci okoli kroga osmih glasbil.',
    razlaga: 'Tim Murray-Browne in sodelavci so v krog postavili osem povezanih glasbil. Obiskovalci jih sprožajo z dotikom, gibom, svetlobo ali senco. Računalnik pomaga usklajevati tempo in harmonijo. Ker so obrnjeni drug proti drugemu, igralci opazujejo in poslušajo tudi odzive drugih.',
    primer: 'Reactable',
    besedilo: 'Na svetleči mizi Reactable so fizični moduli. Ko enega približaš drugemu ali ga zavrtiš, se spremeni zvok. Na površini vidiš, kateri moduli so povezani. Več ljudi lahko hkrati spreminja isto zvočno sliko in se sproti odziva na odločitve soigralcev.',
    vhod: 'Dotik ali senca', obdelava: 'Pretvorba geste v glasbeni ukaz', odziv: 'Sprememba skupnega zvoka',
    vprasanje: 'Luči na koncertu se prižigajo po vnaprej določeni časovnici. Kaj opazuješ?',
    moznosti: ['Interakcijo z glasbeniki', 'Sinhronizacijo s posnetkom'],
    pravilen: 1, pojasnilo: 'Za interakcijo bi sistem lahko meril glasnost igranja v živo in ji prilagajal svetlost luči.'
  }
]

export const viri = [
  ['Random International – Rain Room', 'https://www.random-international.com/rain-room'],
  ['teamLab – Flowers and People', 'https://www.teamlab.art/press/nmacc260702-2/'],
  ['Frieder Weiss – Mortal Engine', 'https://www.frieder-weiss.de/works/all/Mortal-Engine.php'],
  ['MediaArtTube – posnetek predstave Mortal Engine', 'https://www.youtube.com/watch?v=CHKLr_pvj2I'],
  ['Tim Murray-Browne – Cave of Sounds', 'https://timmb.com/cave-of-sounds/'],
  ['Murray-Browne in sod. (2014) – The Cave of Sounds, NIME, str. 307–310', 'https://timmb.com/pdf/murray-browne2014cave-of-sounds.pdf'],
  ['Reactable Systems – Reactable Live', 'https://reactable.com/live/']
]
