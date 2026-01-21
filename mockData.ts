
import { Pet } from './types';

export const PETS: Pet[] = [
  {
    id: '1',
    name: 'Buddy',
    breed: '金毛寻回犬',
    age: '2 岁',
    gender: '公',
    weight: '14 kg',
    location: '加州圣地亚哥',
    distance: '2.5 公里',
    description: 'Buddy 是一个充满活力的小可爱，正在寻找永远的家。他喜欢在海滩漫步，在公园玩捡球游戏，还喜欢在看电影时蜷缩在沙发上。他学得很快，已经掌握了坐下、等待和握手等基本指令。',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAdSVTmqveb5wPNR9hJxB8j0_xEyldVlCOYf04iLTRuqHmtfYNeEZ59y2pSb4WAK9S3GBXjVko0pkOyEyJ037GAHwxlBaYtmkWnU2BiFi4McTSNGaT44nKY_qk5kR9mv1pKqaYbzp1sn2uXvxTG-1kboxW2D2ZGncbPmOIoR_TSYVnoQqiwGKfWe8gXYD4_972_uNqTgh07RJv-eGpCRTaMDeiclbJGEFCt9zRzz2xMWP4YCcBE5ieqpy1x5bElfciqnig1o4wMQng',
    gallery: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBIK-0DIpLTrX8GpB_mFUqBcpLVMdaekq7DH69zsfKHkEix3AvhHcWdc5gEQ7xjbJihAczjqlWAzm-9_EUumi7rhYRi3udPiyEHbNBs0NNMZATLwomBQDHPC5S_g73YBKNq9Z7G2JQ4j_cOTlXCVjbPNmmPvtQj2pMv4CnqenPBl8prsv9sTTZZZnvU6th-ze_iKXMdpz44XmO8JH2NaocamkmHzQCYIU7ZMjyXlB7dJWqeJSlwS1TW3D-FF7aOPCXi1MWWMvmAPIs',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDDSBYWh_KLfUV94HgvrbEVvXYlc8DYzBq2lWMou4K5QejZE9zh58RFuFOYJ52r8YfPNy6cg7hts6I_N2ZeUj8WxN2YBwGfvB_R8PwK_NwBwgIytGKqe4wn7Kffn1T5b2I1pKaQKvUVeawCR3kr-0kfRwDI0MB47CuQLyoN7IiQbaeAFt-k3O7AOfxTI-oq5SLJRHis71bhufMyfAy8H7rsPrOk4sM06OLjGuUom1VVknpk4LbWg0urG8bb5-zo4IqA0q82oG4rHjc',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBNI4jQujEiq5elQgD4TCdG5sw2nLN_e0gMLWu6NWxbWS87c9PBn2m1_wnymC4s9yWS7JcS5_Gk5U9gH9I41sTkg1ETKeat0frBamiRhVvQQIj7k86r6nFE-8L49tfvOhodbuptOesQNv6zzR1VyHAE-fPqQgpuwyQZpsR5m_aoL56lPHmpzIZmg4cWLLN1uh7Z10frU3OqLtrluTK3V0gF3onoebMuxdpTtlsFkU8I-lWi4-b9XmjNubTgqQ0KPF-Buh2BfmSWxMg'
    ],
    tags: ['已接种疫苗', '已绝育', '对孩子友好'],
    shelter: {
      id: 's1',
      name: '爪爪救助站',
      verified: true
    },
    category: 'dog'
  },
  {
    id: '2',
    name: 'Luna',
    breed: '虎斑猫',
    age: '6 个月',
    gender: '母',
    weight: '3 kg',
    location: '旧金山',
    distance: '4.0 公里',
    description: 'Luna 是一只非常文静的小猫。她更喜欢安静的环境，会在你读书的时候坐在你的大腿上。',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCzRRTPIqzC97nRjPma0-0ctM3oCiQO3_J1BBMYFZ-PdG7SrzrsgFuE3e4xL7L-vBM0PpM-qZX0YbvAAbI1WssEXwjl3RRdLuTyg-DcBmoXNa6vAhs08kB9WfAiqwUjoYun_lxz5lbghtUKJmskxmQx3NGkgQgNTCW4vy9cuLWEJvE258lDNVP9W9WQf1vweQm5GkWy9lIaM1IQn-wmhP7RSJW9QTbQjOOpabjc5_1t-i5RWAdjLqIKwa1JsKawwiXG0Q4Ts27ri0Q',
    gallery: [],
    tags: ['已接种疫苗'],
    shelter: {
      id: 's2',
      name: '流浪猫协会',
      verified: true
    },
    category: 'cat'
  }
];
