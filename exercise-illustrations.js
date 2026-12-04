/* Local, dependency-free exercise illustrations. */
(function () {
  const standing = {
    head: [140, 40], shoulder: [140, 61], hip: [140, 96],
    arms: [[[140, 62], [123, 79], [121, 96]], [[140, 62], [157, 79], [159, 96]]],
    legs: [[[140, 96], [127, 121], [126, 145]], [[140, 96], [153, 121], [154, 145]]]
  };
  const seatedFront = {
    ...standing, head: [140, 40], shoulder: [140, 61], hip: [140, 100],
    legs: [[[140, 100], [121, 110], [121, 142]], [[140, 100], [159, 110], [159, 142]]]
  };
  const chairStance = {
    head: [131, 40], shoulder: [131, 62], hip: [131, 96], footDirection: 1,
    arms: [[[131, 63], [150, 79], [179, 82]], [[131, 63], [145, 81], [161, 86]]],
    legs: [[[131, 96], [126, 120], [125, 145]], [[131, 96], [141, 120], [140, 144]]]
  };
  const onMat = {
    head: [76, 83], shoulder: [97, 90], hip: [156, 90], plantedHands: [true, true], footDirection: 1,
    arms: [[[94, 90], [94, 117], [93, 143]], [[102, 91], [105, 116], [106, 143]]],
    legs: [[[152, 92], [154, 142], [192, 141]], [[160, 91], [163, 140], [200, 141]]]
  };
  const inSeat = {
    head: [108, 44], shoulder: [110, 66], hip: [120, 111], footDirection: 1,
    arms: [[[110, 66], [117, 91], [135, 104]], [[113, 68], [124, 89], [141, 103]]],
    legs: [[[120, 111], [157, 112], [161, 143]], [[120, 112], [162, 113], [165, 142]]]
  };
  const bridge = {
    head: [62, 130], shoulder: [86, 135], hip: [132, 133], footDirection: 1,
    arms: [[[87, 134], [104, 141], [127, 141]], [[88, 135], [104, 143], [125, 144]]],
    legs: [[[132, 133], [160, 108], [179, 143]], [[132, 133], [163, 110], [185, 144]]]
  };
  const poses = {
    stand: standing,
    march: { ...standing,
      arms: [[[140, 62], [120, 80], [108, 90]], [[140, 62], [157, 82], [157, 101]]],
      legs: [[[140, 96], [127, 120], [126, 145]], [[140, 96], [165, 107], [165, 132]]]
    },
    mobilityOpen: { ...standing,
      arms: [[[140, 62], [115, 80], [104, 71]], [[140, 62], [165, 80], [176, 71]]]
    },
    mobilityClose: { ...standing,
      arms: [[[140, 62], [124, 87], [132, 80]], [[140, 62], [156, 87], [148, 80]]]
    },
    wallSlideStart: { ...standing,
      arms: [[[140, 62], [110, 76], [104, 52]], [[140, 62], [170, 76], [176, 52]]]
    },
    wallSlideEnd: { ...standing,
      arms: [[[140, 62], [115, 49], [106, 27]], [[140, 62], [165, 49], [174, 27]]]
    },
    squatStand: {
      head: [132, 40], shoulder: [135, 61], hip: [143, 96], footDirection: -1,
      arms: [[[135, 61], [121, 78], [104, 76]], [[137, 63], [126, 82], [109, 81]]],
      legs: [[[143, 96], [131, 120], [131, 145]], [[147, 96], [139, 120], [138, 145]]]
    },
    squatTouch: {
      head: [111, 62], shoulder: [125, 80], hip: [160, 108], footDirection: -1,
      arms: [[[125, 80], [108, 94], [88, 84]], [[128, 83], [112, 98], [94, 90]]],
      legs: [[[160, 108], [128, 111], [131, 145]], [[164, 109], [137, 114], [138, 145]]]
    },
    support: chairStance,
    lunge: {
      head: [132, 61], shoulder: [131, 82], hip: [128, 112], footDirection: 1,
      arms: [[[131, 82], [153, 91], [179, 82]], [[129, 83], [124, 98], [122, 109]]],
      legs: [[[128, 112], [150, 116], [145, 144]], [[126, 113], [94, 137], [77, 143]]]
    },
    calfUp: {
      ...chairStance, head: [131, 34], shoulder: [131, 56], hip: [131, 90], shoePitch: 18,
      arms: [[[131, 57], [149, 72], [179, 82]], [[131, 57], [145, 73], [161, 86]]],
      legs: [[[131, 90], [126, 115], [125, 140]], [[131, 90], [141, 115], [140, 139]]]
    },
    wallPush: {
      head: [170, 56], shoulder: [153, 75], hip: [123, 106], footDirection: 1,
      arms: [[[153, 75], [180, 80], [209, 79]], [[155, 80], [184, 87], [209, 88]]],
      legs: [[[123, 106], [105, 125], [89, 143]], [[126, 107], [112, 128], [101, 143]]]
    },
    wallPushBent: {
      head: [186, 58], shoulder: [174, 77], hip: [134, 107], footDirection: 1,
      arms: [[[174, 77], [176, 95], [209, 79]], [[175, 81], [183, 103], [209, 88]]],
      legs: [[[134, 107], [110, 126], [89, 143]], [[136, 110], [116, 129], [101, 143]]]
    },
    kneePushUp: {
      head: [81, 80], shoulder: [103, 91], hip: [150, 116], plantedHands: [true, true], footDirection: 1,
      arms: [[[103, 91], [103, 117], [103, 141]], [[106, 94], [109, 118], [112, 141]]],
      legs: [[[150, 116], [175, 143], [195, 127]], [[153, 117], [181, 142], [200, 126]]]
    },
    kneePushDown: {
      head: [79, 105], shoulder: [101, 114], hip: [151, 131], plantedHands: [true, true], footDirection: 1,
      arms: [[[101, 114], [116, 127], [103, 141]], [[106, 117], [123, 130], [112, 141]]],
      legs: [[[151, 131], [175, 143], [195, 127]], [[153, 132], [181, 142], [200, 126]]]
    },
    bandRowStart: {
      head: [102, 52], shoulder: [105, 73], hip: [105, 128], footDirection: 1,
      arms: [[[105, 74], [132, 88], [157, 98]], [[109, 76], [134, 92], [162, 102]]],
      legs: [[[105, 128], [147, 121], [186, 140]], [[107, 129], [152, 125], [192, 141]]]
    },
    bandRowPull: {
      head: [102, 52], shoulder: [105, 73], hip: [105, 128], footDirection: 1,
      arms: [[[105, 74], [89, 102], [119, 102]], [[109, 76], [95, 105], [125, 105]]],
      legs: [[[105, 128], [147, 121], [186, 140]], [[107, 129], [152, 125], [192, 141]]]
    },
    pullTogether: { ...standing,
      arms: [[[140, 62], [119, 75], [128, 76]], [[140, 62], [161, 75], [152, 76]]]
    },
    pullApart: { ...standing,
      arms: [[[140, 62], [110, 65], [86, 66]], [[140, 62], [170, 65], [194, 66]]]
    },
    dumbbellHang: {
      head: [85, 56], shoulder: [104, 68], hip: [151, 97], footDirection: -1,
      arms: [[[108, 68], [111, 94], [111, 124]], [[103, 70], [92, 88], [73, 103]]],
      legs: [[[151, 97], [143, 120], [137, 144]], [[154, 99], [169, 120], [182, 144]]]
    },
    dumbbellPull: {
      head: [85, 56], shoulder: [104, 68], hip: [151, 97], footDirection: -1,
      arms: [[[108, 68], [139, 80], [135, 104]], [[103, 70], [92, 88], [73, 103]]],
      legs: [[[151, 97], [143, 120], [137, 144]], [[154, 99], [169, 120], [182, 144]]]
    },
    bridgeDown: bridge,
    bridgeUp: { ...bridge, hip: [135, 110],
      legs: [[[135, 110], [163, 104], [179, 143]], [[135, 110], [164, 107], [185, 144]]]
    },
    floorPressStart: { ...bridge,
      arms: [[[86, 135], [102, 135], [102, 109]], [[89, 134], [84, 134], [84, 106]]]
    },
    floorPressTop: { ...bridge,
      arms: [[[86, 135], [93, 111], [96, 88]], [[89, 134], [84, 109], [84, 84]]]
    },
    birdDogStart: onMat,
    birdDogReach: { ...onMat, plantedHands: [false, true],
      arms: [[[94, 90], [69, 89], [43, 88]], [[102, 91], [105, 116], [106, 143]]],
      legs: [[[152, 92], [154, 142], [192, 141]], [[158, 91], [190, 90], [225, 89]]]
    },
    deadBugStart: { ...bridge,
      arms: [[[86, 135], [92, 114], [90, 93]], [[86, 133], [84, 113], [81, 90]]],
      legs: [[[132, 133], [136, 104], [166, 104]], [[133, 131], [140, 100], [172, 99]]]
    },
    deadBugReach: { ...bridge,
      arms: [[[86, 135], [92, 114], [90, 93]], [[86, 133], [84, 113], [81, 90]]],
      legs: [[[132, 133], [151, 110], [172, 142]], [[133, 131], [140, 100], [172, 99]]]
    },
    kneePlank: {
      head: [73, 95], shoulder: [94, 107], hip: [146, 125], plantedHands: [true, true], footDirection: 1,
      arms: [[[94, 107], [94, 141], [65, 142]], [[98, 111], [99, 142], [74, 143]]],
      legs: [[[146, 125], [175, 142], [197, 132]], [[151, 125], [180, 143], [201, 131]]]
    },
    walkContact: {
      head: [141, 40], shoulder: [137, 61], hip: [136, 96], footDirection: 1,
      arms: [[[137, 61], [123, 80], [110, 89]], [[139, 62], [155, 80], [170, 80]]],
      legs: [[[136, 96], [159, 119], [177, 143]], [[137, 97], [117, 119], [95, 144]]]
    },
    walkPass: {
      head: [142, 40], shoulder: [139, 60], hip: [137, 96], footDirection: 1,
      arms: [[[139, 60], [132, 80], [128, 97]], [[141, 61], [142, 82], [147, 95]]],
      legs: [[[137, 96], [140, 120], [142, 145]], [[139, 97], [151, 117], [130, 132]]]
    },
    strollContact: {
      ...standing, head: [143, 40], shoulder: [141, 61], hip: [140, 96], footDirection: 1,
      arms: [[[141, 61], [135, 81], [127, 97]], [[142, 61], [148, 81], [155, 94]]],
      legs: [[[140, 96], [154, 120], [162, 145]], [[141, 97], [128, 122], [120, 144]]]
    },
    strollPass: {
      ...standing, head: [142, 40], shoulder: [141, 61], hip: [140, 96], footDirection: 1,
      arms: [[[141, 61], [138, 81], [137, 98]], [[142, 61], [145, 81], [147, 96]]],
      legs: [[[140, 96], [141, 121], [140, 145]], [[141, 97], [145, 119], [136, 136]]]
    },
    runStride: {
      head: [151, 41], shoulder: [143, 61], hip: [134, 94], footDirection: 1,
      arms: [[[143, 61], [125, 78], [141, 84]], [[145, 62], [156, 75], [175, 63]]],
      legs: [[[134, 94], [166, 107], [181, 129]], [[135, 95], [107, 120], [89, 111]]]
    },
    catRound: {
      ...onMat, head: [81, 100], shoulder: [99, 89], hip: [155, 88], roundedBack: true,
      arms: [[[95, 90], [94, 117], [93, 143]], [[102, 91], [105, 116], [106, 143]]]
    },
    breathIn: { ...standing,
      arms: [[[140, 62], [119, 80], [102, 84]], [[140, 62], [161, 80], [178, 84]]]
    },
    inclineStart: {
      head: [87, 43], shoulder: [99, 63], hip: [122, 111], footDirection: 1,
      arms: [[[99, 64], [99, 87], [119, 65]], [[103, 66], [106, 88], [127, 70]]],
      legs: inSeat.legs
    },
    inclinePress: {
      head: [87, 43], shoulder: [99, 63], hip: [122, 111], footDirection: 1,
      arms: [[[99, 64], [128, 52], [154, 40]], [[103, 66], [132, 56], [160, 44]]],
      legs: inSeat.legs
    },
    chestStart: { ...inSeat,
      arms: [[[110, 66], [109, 86], [135, 77]], [[114, 69], [116, 89], [143, 81]]]
    },
    chestPress: { ...inSeat,
      arms: [[[110, 66], [137, 74], [163, 76]], [[114, 69], [141, 77], [170, 80]]]
    },
    pecOpen: { ...seatedFront,
      arms: [[[140, 62], [105, 68], [87, 61]], [[140, 62], [175, 68], [193, 61]]]
    },
    pecClose: { ...seatedFront,
      arms: [[[140, 62], [111, 78], [134, 79]], [[140, 62], [169, 78], [146, 79]]]
    },
    shoulderPressStart: { ...seatedFront,
      arms: [[[140, 62], [112, 75], [110, 52]], [[140, 62], [168, 75], [170, 52]]]
    },
    shoulderPressTop: { ...seatedFront,
      arms: [[[140, 62], [115, 43], [114, 19]], [[140, 62], [165, 43], [166, 19]]]
    },
    sideRaiseStart: { ...standing,
      arms: [[[140, 62], [124, 79], [121, 95]], [[140, 62], [156, 79], [159, 95]]]
    },
    sideRaiseTop: { ...standing,
      arms: [[[140, 62], [111, 63], [86, 62]], [[140, 62], [169, 63], [194, 62]]]
    },
    machineSideStart: { ...seatedFront,
      arms: [[[140, 62], [116, 87], [107, 81]], [[140, 62], [164, 87], [173, 81]]]
    },
    machineSideTop: { ...seatedFront,
      arms: [[[140, 62], [104, 65], [96, 56]], [[140, 62], [176, 65], [184, 56]]]
    },
    legPressBent: { ...inSeat,
      legs: [[[120, 111], [150, 91], [176, 117]], [[124, 110], [154, 91], [182, 115]]]
    },
    legPressExtend: { ...inSeat,
      legs: [[[120, 111], [164, 109], [208, 114]], [[124, 110], [168, 105], [214, 110]]]
    },
    legExtensionLow: inSeat,
    legExtensionHigh: { ...inSeat,
      legs: [[[120, 111], [157, 112], [189, 110]], [[120, 112], [162, 113], [195, 113]]]
    },
    curlOut: { ...inSeat,
      legs: [[[120, 111], [157, 112], [193, 108]], [[120, 112], [162, 113], [198, 109]]]
    },
    curlIn: { ...inSeat,
      legs: [[[120, 111], [157, 112], [142, 140]], [[120, 112], [162, 113], [148, 139]]]
    },
    hipThrustLow: {
      head: [73, 63], shoulder: [93, 76], hip: [132, 121], footDirection: 1,
      arms: [[[94, 77], [112, 99], [133, 111]], [[97, 79], [119, 96], [140, 112]]],
      legs: [[[132, 121], [162, 105], [181, 144]], [[133, 123], [163, 108], [188, 144]]]
    },
    hipThrustHigh: {
      head: [71, 72], shoulder: [94, 78], hip: [146, 85], footDirection: 1,
      arms: [[[94, 77], [117, 89], [144, 78]], [[97, 79], [119, 91], [150, 82]]],
      legs: [[[146, 85], [178, 108], [181, 144]], [[148, 88], [184, 109], [188, 144]]]
    },
    kickbackStart: {
      head: [124, 42], shoulder: [133, 64], hip: [144, 99], cuffLeg: 0,
      arms: [[[131, 64], [112, 76], [84, 78]], [[135, 66], [116, 86], [84, 84]]],
      legs: [[[147, 99], [151, 122], [152, 141]], [[141, 100], [136, 121], [137, 142]]]
    },
    kickbackExtend: {
      head: [124, 42], shoulder: [133, 64], hip: [144, 99], cuffLeg: 0,
      arms: [[[131, 64], [112, 76], [84, 78]], [[135, 66], [116, 86], [84, 84]]],
      legs: [[[147, 99], [164, 119], [179, 136]], [[141, 100], [136, 121], [137, 142]]]
    },
    proneWStart: {
      head: [64, 118], shoulder: [85, 124], hip: [140, 137], footDirection: 1,
      arms: [[[85, 122], [104, 135], [81, 140]], [[90, 125], [108, 138], [85, 143]]],
      legs: [[[140, 137], [163, 139], [189, 141]], [[140, 138], [166, 140], [197, 142]]]
    },
    proneWRaise: {
      head: [64, 114], shoulder: [85, 120], hip: [140, 137], footDirection: 1,
      arms: [[[85, 119], [104, 113], [81, 106]], [[90, 122], [108, 118], [86, 112]]],
      legs: [[[140, 137], [163, 139], [189, 141]], [[140, 138], [166, 140], [197, 142]]]
    }
  };

  const guide = {
    'wall-arm-slide': ['背靠墙，手臂放松','贴墙缓慢上滑','保持自然呼吸，抬到肩部舒服的高度。','wallSlideStart','wallSlideEnd','wallSlide'],
    'standing-lateral-reach': ['手臂自然在体侧','向两侧缓慢抬臂','控制速度，避免耸肩。','sideRaiseStart','sideRaiseTop','floor'],
    'prone-w-raise': ['俯卧，双臂呈 W 形','双臂轻轻抬起','头颈放松，避免用腰部借力。','proneWStart','proneWRaise','mat'],
    'warmup-march': ['自然站立','交替抬膝','小步踏稳，配合自然摆臂。','stand','march','floor'],
    'warmup-mobility': ['轻收手臂','向两侧舒展','活动幅度以舒服为准，不要弹震。','mobilityClose','mobilityOpen','floor'],
    'chair-squat': ['站在椅前','臀部向后坐','膝盖跟随脚尖，椅子靠墙放稳。','squatStand','squatTouch','sitChair'],
    'glute-bridge': ['仰卧屈膝','抬起髋部','轻收腹，不要为了抬高而拱腰。','bridgeDown','bridgeUp','mat'],
    'supported-reverse-lunge': ['扶稳椅背','一脚向后','先用小幅度，保持躯干稳定。','support','lunge','supportChair'],
    'calf-raise': ['脚跟落地','缓慢提踵','扶稳椅背，不要弹跳。','support','calfUp','supportChair'],
    'wall-pushup': ['手扶墙面','屈肘靠墙','头到脚保持自然直线，墙面需稳固。','wallPush','wallPushBent','wall'],
    'knee-pushup': ['双膝与手撑地','屈肘再推回','腰背保持稳定；吃力时改做墙面版。','kneePushUp','kneePushDown','mat'],
    'band-row': ['坐稳，弹力带绕脚','手肘向后拉','先轻拉检查带子和脚下是否稳固。','bandRowStart','bandRowPull','band'],
    'band-pull-apart': ['双手胸前握带','向两侧拉开','肩膀放松，弹力带远离脸部。','pullTogether','pullApart','bandChest'],
    'dumbbell-row': ['扶稳支撑，俯身','手肘拉向髋部','先用轻重量，躯干不要扭转。','dumbbellHang','dumbbellPull','rowBench'],
    'dumbbell-floor-press': ['仰卧，哑铃在胸侧','向上推至舒适位置','使用轻重量，肩部疼痛时停止。','floorPressStart','floorPressTop','dumbbellMat'],
    'bird-dog': ['四点跪姿','伸出对侧手脚','骨盆保持平稳，不要拱腰。','birdDogStart','birdDogReach','mat'],
    'dead-bug': ['仰卧，屈膝抬腿','单侧脚跟点地','腰背保持舒适，动作幅度可缩小。','deadBugStart','deadBugReach','mat'],
    'knee-plank': ['前臂和膝盖着地','收腹，自然呼吸','肘在肩下；腰背下塌或疼痛时结束。','kneePlank','kneePlank','mat'],
    'brisk-walk': ['重心通过支撑脚','迈步并自然摆臂','逐步加快到略喘但仍能说短句。','walkPass','walkContact','path'],
    'run-walk-intervals': ['步行热身','轻松跑走交替','按能说短句的节奏慢跑；不追配速。','walkContact','runStride','treadmill'],
    'gym-leg-press': ['坐稳、脚踩踏板','缓慢推离再回收','膝盖保持自然方向，不锁膝；使用轻重量。','legPressBent','legPressExtend','legPressMachine'],
    'gym-chest-press': ['握把在胸侧','平稳向前推','肩膀放松，不锁肘；先确认座椅高度。','chestStart','chestPress','chestMachine'],
    'gym-incline-chest-press': ['握把在胸上方','向前上方平推','背部贴稳靠垫，轻重量开始，不锁肘。','inclineStart','inclinePress','inclineMachine'],
    'gym-pec-deck': ['双臂自然打开','胸前缓慢合拢','肩膀放松，不要将手臂过度向后拉。','pecOpen','pecClose','pecMachine'],
    'gym-shoulder-press': ['手柄在肩部两侧','平稳向上推','腰背贴稳靠垫，不耸肩；出现疼痛就停止。','shoulderPressStart','shoulderPressTop','shoulderMachine'],
    'gym-lateral-raise': ['手臂自然垂在体侧','抬至肩部附近','使用轻重量，不甩动借力，也不必抬过肩。','machineSideStart','machineSideTop','raiseMachine'],
    'gym-leg-extension': ['坐稳，膝盖自然弯曲','缓慢伸膝再还原','不猛踢、不锁膝；先请教练确认器械位置。','legExtensionLow','legExtensionHigh','extensionMachine'],
    'gym-seated-leg-curl': ['坐稳，腿部伸展','脚跟向后弯曲','固定大腿并轻重量起步；腿后侧抽痛时停止。','curlOut','curlIn','curlMachine'],
    'gym-hip-thrust': ['背部与髋部放稳','缓慢抬起髋部','脚掌踩实，不要用腰部过度后仰；先确认器械限位。','hipThrustLow','hipThrustHigh','hipMachine'],
    'cable-glute-kickback': ['扶稳器械，脚踝固定','小幅向后伸髋','躯干稳定，不扭腰或甩腿；先确认绑带和配重。','kickbackStart','kickbackExtend','lowCable'],
    'slow-walk': ['轻步落地','自然换脚','选择平坦路线，保持能自然交谈。','strollContact','strollPass','path'],
    'cat-cow': ['四点跪姿，背部自然','轻柔拱背','配合呼吸活动，只在舒服范围内。','birdDogStart','catRound','mat'],
    'cooldown-stretch': ['自然站立，放慢呼吸','轻轻打开双臂，再慢慢放下','不屏气、不弹震；有疼痛就停止。','stand','breathIn','floor']
  };

  const facingForward = new Set([
    'stand', 'march', 'mobilityOpen', 'mobilityClose', 'wallSlideStart', 'wallSlideEnd',
    'pullTogether', 'pullApart', 'sideRaiseStart', 'sideRaiseTop', 'breathIn', 'breathOut',
    'pecOpen', 'pecClose', 'shoulderPressStart', 'shoulderPressTop', 'machineSideStart', 'machineSideTop'
  ]);

  const colors = {
    hair: '#263e36', skin: '#daac8c', skinShade: '#c3997f',
    shirt: '#34715a', shirtShade: '#295744', shirtLight: '#78a28a',
    trousers: '#2f4b41', trousersShade: '#4f6459', sole: '#2d443b', shoe: '#d9e2d8'
  };

  function xy([x, y]) {
    return `${x.toFixed(2)} ${y.toFixed(2)}`;
  }

  function between(start, end, fraction) {
    return [start[0] + (end[0] - start[0]) * fraction, start[1] + (end[1] - start[1]) * fraction];
  }

  function normal(from, to) {
    const dx = to[0] - from[0];
    const dy = to[1] - from[1];
    const length = Math.hypot(dx, dy) || 1;
    return [-dy / length, dx / length];
  }

  function edge([x, y], [nx, ny], width) {
    return [x + nx * width, y + ny * width];
  }

  function angle(from, to) {
    return Math.atan2(to[1] - from[1], to[0] - from[0]) * 180 / Math.PI;
  }

  function taperedSegment(start, end, startWidth, endWidth, fill) {
    const perpendicular = normal(start, end);
    return `<path fill="${fill}" d="M${xy(edge(start, perpendicular, startWidth))}L${xy(edge(end, perpendicular, endWidth))}
      Q${xy(end)} ${xy(edge(end, perpendicular, -endWidth))}L${xy(edge(start, perpendicular, -startWidth))}Z"/>`;
  }

  // The outline follows both sides of each limb so bends have a continuous silhouette.
  function taperedLimb([start, joint, end], [top, middle, tip], fill) {
    const upper = normal(start, joint);
    const lower = normal(joint, end);
    const angleBisector = [upper[0] + lower[0], upper[1] + lower[1]];
    const length = Math.hypot(...angleBisector);
    const elbow = length > .2 ? angleBisector.map((value) => value / length) : upper;
    const aboveBend = between(start, joint, .76);
    const belowBend = between(joint, end, .28);
    return `<path fill="${fill}" d="M${xy(edge(start, upper, top))}
      L${xy(edge(aboveBend, upper, middle + .5))}Q${xy(edge(joint, elbow, middle + .4))} ${xy(edge(belowBend, lower, middle))}
      L${xy(edge(end, lower, tip))}Q${xy(end)} ${xy(edge(end, lower, -tip))}
      L${xy(edge(belowBend, lower, -middle))}Q${xy(edge(joint, elbow, -middle - .4))} ${xy(edge(aboveBend, upper, -middle - .5))}
      L${xy(edge(start, upper, -top))}Z"/>`;
  }

  function drawHead(head, shoulder, front, face) {
    const tilt = angle(shoulder, head) + 90;
    const outline = front
      ? 'M-7-7Q0-13 7-7L8 1Q8 8 2 11H-2Q-8 8-8 1Z'
      : 'M-8-6Q-5-13 3-11Q9-10 8-3L10 1L7 2Q8 8 3 10L-2 9Q-7 7-8 1Z';
    const hairstyle = front
      ? 'M-8 2L-9-5Q-9-13 0-14Q9-13 9-5L8 2L6-5Q2-4-3-7L-6-3Z'
      : 'M-8 4L-9-5Q-8-13 0-14Q8-13 9-6L6-5Q-1-5-4-8L-5-2L-6 4Z';
    return `${taperedSegment(shoulder, between(shoulder, head, .62), 5.1, 4.1, colors.skinShade)}
      <g transform="translate(${xy(head)}) rotate(${tilt.toFixed(2)}) scale(${face * .9} .9)">
        <path fill="${colors.skin}" d="${outline}"/>
        <path fill="${colors.hair}" d="${hairstyle}"/>
        ${front ? '' : `<path fill="none" stroke="${colors.skinShade}" stroke-width=".8" d="M-3 0Q-6-1-5 2q1 2 2 1"/>`}
      </g>`;
  }

  function drawTorso(shoulder, hip, front, roundedBack) {
    const length = Math.hypot(hip[0] - shoulder[0], hip[1] - shoulder[1]);
    const tilt = angle(shoulder, hip) - 90;
    const halfWidth = front ? 13 : 10;
    const waist = front ? 9 : 8;
    const y = length.toFixed(2);
    const shirt = roundedBack
      ? `M-5-6Q-10-5-10 2C-1 ${length * .26} 3 ${length * .67}-8 ${y}Q0 ${length + 3} 8 ${y}
        C25 ${length * .67} 25 ${length * .27} 10 2Q10-5 5-6Q0-2-5-6Z`
      : `M-5-6Q-${halfWidth}-5 -${halfWidth} 2Q-${halfWidth} 9 -${waist} ${length * .55}
        L-${waist} ${y}Q0 ${length + 3} ${waist} ${y}L${waist} ${length * .55}Q${halfWidth} 9 ${halfWidth} 2Q${halfWidth}-5 5-6Q0-2-5-6Z`;
    return `<g transform="translate(${xy(shoulder)}) rotate(${tilt.toFixed(2)})">
      <path fill="${colors.trousers}" d="M-${waist} ${length - 7}Q0 ${length - 9} ${waist} ${length - 7}l2 9q-2 7-11 7q-9 0-11-7Z"/>
      <path fill="${colors.shirt}" d="${shirt}"/>
      ${roundedBack ? '' : `<path fill="${colors.shirtShade}" opacity=".48" d="M${halfWidth - 2} 3Q${waist - 3} 11 ${waist - 3} ${length * .53}
        L${waist - 4} ${length + 1}L${waist} ${y}L${waist} ${length * .55}Q${halfWidth} 8 ${halfWidth - 2} 3Z"/>`}
      <path fill="none" stroke="${colors.shirtLight}" stroke-width="1.15" stroke-linecap="round" d="M-5-5Q0 0 5-5"/>
    </g>`;
  }

  function drawArm([start, elbow, wrist], front, far, planted) {
    const skin = far ? colors.skinShade : colors.skin;
    const [x, y] = wrist;
    const hand = planted
      ? `<ellipse fill="${skin}" cx="${x - 2.5}" cy="${y + 2.5}" rx="5.5" ry="2.5"/>`
      : `<ellipse fill="${skin}" cx="${x}" cy="${y}" rx="3.6" ry="2.65" transform="rotate(${angle(elbow, wrist).toFixed(2)} ${xy(wrist)})"/>`;
    return `${taperedLimb([start, elbow, wrist], [5.4, 3.5, 2.4], skin)}
      ${taperedSegment(start, between(start, elbow, front ? .42 : .36), 6, 4.7, far ? colors.shirtShade : colors.shirt)}
      ${hand}`;
  }

  function drawLeg([hip, knee, ankle], far, direction, cuff, shoePitch) {
    const bend = angle(knee, ankle) - 90;
    const tilt = shoePitch ?? Math.min(25, Math.max(-25, bend)) * .6;
    return `${taperedLimb([hip, knee, ankle], [8.4, 5.3, 3.4], far ? colors.trousersShade : colors.trousers)}
      ${cuff ? taperedSegment(between(knee, ankle, .76), between(knee, ankle, .98), 4.8, 4.35, '#c8a86e') : ''}
      <g transform="translate(${xy(ankle)}) rotate(${tilt.toFixed(2)}) scale(${direction} 1)">
        <path fill="${far ? '#aebbaf' : colors.shoe}" d="M-4-3H3L6 0l4 1q3 1 2 3H-4Z"/>
        <path fill="${colors.sole}" d="M-4 4h16q0 2-3 2H-4Z"/>
      </g>`;
  }

  function drawPose(name) {
    const { head, shoulder, hip, arms, legs, plantedHands, footDirection, roundedBack, cuffLeg, shoePitch } = poses[name];
    const front = facingForward.has(name);
    const face = head[0] < shoulder[0] && !/^(bridge|floorPress|deadBug|hipThrust)/.test(name) ? -1 : 1;
    const shoulderAt = (index) => front ? [shoulder[0] + (index ? 9 : -9), shoulder[1] + 1] : arms[index][0];
    const hipAt = (index) => front ? [hip[0] + (index ? 6 : -6), hip[1]] : legs[index][0];
    const arm = (index, far) => drawArm([shoulderAt(index), ...arms[index].slice(1)], front, far, plantedHands?.[index]);
    const leg = (index, far) => drawLeg([hipAt(index), ...legs[index].slice(1)], far, footDirection ?? (front ? (index ? 1 : -1) : face), cuffLeg === index, shoePitch);
    return `<g class="diagram-athlete">
      ${leg(1, true)}${arm(1, true)}${leg(0, false)}${drawHead(head, shoulder, front, face)}
      ${drawTorso(shoulder, hip, front, roundedBack)}${arm(0, false)}
    </g>`;
  }

  const frameOutline = (d) => `<path class="diagram-prop" d="${d}"/>`;
  const contactLine = (d) => `<path class="diagram-accent" d="${d}"/>`;
  const cushion = (x, y, width, height, radius = 4) =>
    `<rect class="diagram-padding" x="${x}" y="${y}" width="${width}" height="${height}" rx="${radius}"/>`;

  function drawEquipment(name, pose) {
    const hand = pose.arms[0][2];
    const ankle = pose.legs[0][2];
    const knee = pose.legs[0][1];
    if (name === 'mat' || name === 'dumbbellMat') return '<path class="diagram-mat" d="M49 145h171l10 5H38Z"/>';
    if (name === 'path') return '<path class="diagram-track" d="M53 139h167m-146 14h148m-102-8h12m28 0h12"/>';
    if (name === 'wallSlide') return `<rect class="diagram-wall" x="86" y="21" width="108" height="127" rx="4"/><path class="diagram-track" d="M86 113h108M140 21v127"/>`;
    if (name === 'wall') return `<path class="diagram-wall" d="M210 22h22v126h-22Z"/><path class="diagram-track" d="M218 26v117"/>`;
    if (name === 'sitChair') return frameOutline('M160 147v-34h45m0 34V68h8v45h-8') + cushion(154, 110, 57, 7);
    if (name === 'supportChair') return frameOutline('M179 83v62m0-34h38v34m-24-62v28') + cushion(174, 77, 23, 8) + cushion(178, 108, 44, 7);
    if (name === 'rowBench') return frameOutline('M51 109v36m23-36v36m-29 2h38') + cushion(41, 103, 41, 8);
    if (name === 'treadmill') return frameOutline('M68 144h154l-10 8H78zm134 0 9-52h22v-7h-21m-7 23h-21m-97 44-4 4m120-4 4 4')
      + cushion(203, 82, 31, 8);
    if (name === 'lowCable') return frameOutline('M53 146V38h25v108M53 77h31m-31 8h31M44 146h43')
      + cushion(57, 53, 17, 68) + frameOutline('M59 65h13m-13 14h13m-13 14h13m-13 14h13')
      + '<circle cx="69" cy="134" r="4" fill="#6c8f7b"/>';
    if (name === 'hipMachine') return frameOutline('M67 147V99h22m114 48H65m115 0 30-15h20m-47 15v-10')
      + `<path class="diagram-padding" d="M64 90l36-8 4 10-37 8zm114 52 28-10 22 1v10Z"/>`;
    if (name === 'legPressMachine') {
      const [x, y] = ankle;
      return frameOutline(`M87 146h157m-118 0v-25m84 29 22-16m-11 16 22-16m-18 6L${x + 14} ${y + 12}`)
        + `<path class="diagram-padding" d="M92 64l12-4 21 56-12 5z M114 115h35v10h-35z M${x + 2} ${y + 10}l11-28 7 3-11 28z"/>`;
    }
    if (name === 'extensionMachine' || name === 'curlMachine') {
      const padX = ankle[0] + (name === 'curlMachine' ? -6 : 7);
      return frameOutline(`M90 148h134m-86 0v-28m60 28v-24l-36-12 ${padX} ${ankle[1]}`)
        + cushion(102, 58, 10, 61) + cushion(110, 114, 51, 8)
        + `<circle class="diagram-padding" cx="${knee[0]}" cy="${knee[1]}" r="4"/>`;
    }
    if (name === 'chestMachine' || name === 'inclineMachine') {
      const incline = name === 'inclineMachine';
      const frame = frameOutline(`M76 147h148m-18 0V37h-14m10 3-13 18-7 26-14 11L${hand[0]} ${hand[1]}m-28 64v-26`)
        + cushion(105, 115, 36, 9);
      return frame + (incline
        ? '<path class="diagram-padding" d="M82 62l11-5 28 58-11 5Z"/>'
        : cushion(97, 58, 11, 63));
    }
    if (name === 'pecMachine' || name === 'shoulderMachine' || name === 'raiseMachine') {
      const [, second] = pose.arms;
      const [otherX, otherY] = name === 'raiseMachine' ? second[1] : second[2];
      const [nearX, nearY] = name === 'raiseMachine' ? pose.arms[0][1] : hand;
      return frameOutline(`M83 147h114m-57 0v-37m-58 35V39h116v106M85 45L${nearX} ${nearY}M195 45L${otherX} ${otherY}`)
        + cushion(124, 53, 32, 54) + cushion(119, 104, 42, 9);
    }
    return '';
  }

  function drawContacts(name, pose) {
    const hands = pose.arms.map(([, , wrist]) => wrist);
    const [, knee, ankle] = pose.legs[0];
    if (name === 'band') {
      const foot = [ankle[0] + 6, ankle[1] + 2];
      return contactLine(`M${xy(hands[0])} L${xy(foot)} L${xy(hands[1])}`);
    }
    if (name === 'bandChest') return contactLine(`M${xy(hands[0])} L${xy(hands[1])}`);
    if (name === 'lowCable') return contactLine(`M69 134 L${xy(between(knee, ankle, .86))}`);
    if (name === 'rowBench' || name === 'dumbbellMat') {
      const dumbbells = name === 'rowBench' ? hands.slice(0, 1) : hands;
      return dumbbells.map(([x, y]) =>
        `<g class="diagram-weight" transform="translate(${x} ${y})">
          <path d="M-7 0H7"/><rect x="-11" y="-4" width="5" height="8" rx="1"/><rect x="6" y="-4" width="5" height="8" rx="1"/>
        </g>`
      ).join('');
    }
    if (name === 'extensionMachine' || name === 'curlMachine') {
      const curl = name === 'curlMachine';
      return (curl ? cushion(136, 101, 25, 7) : '') + cushion(ankle[0] + (curl ? -10 : 3), ankle[1] - 5, 9, 9);
    }
    if (name === 'hipMachine') return contactLine(`M${pose.hip[0] - 9} ${pose.hip[1] - 5}q8 7 18 3`);
    return '';
  }

  function drawFrame(poseName, equipment) {
    const pose = poses[poseName];
    return `<g class="diagram-frame">
      <path class="diagram-ground" d="M36 149H242"/>
      ${drawEquipment(equipment, pose)}${drawPose(poseName)}${drawContacts(equipment, pose)}
    </g>`;
  }

  function safeText(value) {
    return String(value).replace(/[&<>"']/g, (char) => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' })[char]);
  }

  const fallback = ['自然站立', '按文字说明练习', '查看该动作的文字说明。', 'stand', 'stand', 'floor'];

  function render(exercise, mode = 'wide') {
    const specialized = window.BackCoach.ids.includes(exercise.id);
    const compact = mode === 'compact';
    if (specialized && !compact) return window.BackCoach.render(exercise.id, mode === 'showcase');

    const [firstLabel, secondLabel, tip, firstPose, secondPose, equipment] = guide[exercise.id] || fallback;
    const still = !specialized && firstPose === secondPose;
    const safeName = safeText(exercise.name);
    const scenes = specialized
      ? [0, 1].map((step) => `<g transform="translate(30 31) scale(.71)">${window.BackCoach.renderCompactFrame(exercise.id, step)}</g>`)
      : [firstPose, secondPose].map((pose) => `<g transform="translate(8 29)">${drawFrame(pose, equipment)}</g>`);
    const firstPanel = still
      ? `<rect class="diagram-panel" x="5" y="4" width="590" height="190" rx="12"/><text class="diagram-svg-label" x="24" y="29">保持姿势</text><g transform="translate(154)">${scenes[0]}</g>`
      : `<rect class="diagram-panel diagram-panel-start" x="5" y="4" width="286" height="190" rx="12"/>
         <text class="diagram-svg-label" x="20" y="29">准备</text>
         <g class="diagram-start-static">${scenes[0]}</g>
         ${compact ? '' : `<g class="diagram-motion-start" aria-hidden="true">${scenes[0]}</g><g class="diagram-motion-end" aria-hidden="true">${scenes[1]}</g>`}`;
    const secondPanel = still ? '' : `<rect class="diagram-panel diagram-panel-end" x="309" y="4" width="286" height="190" rx="12"/>
      <text class="diagram-svg-label" x="324" y="29">动作</text>
      <g class="diagram-end-static" transform="translate(304)">${scenes[1]}</g>
      <circle class="diagram-arrow-disc" cx="300" cy="100" r="13"/><path class="diagram-arrow" d="M294 100h11m-4-5 5 5-5 5"/>`;
    const labels = specialized
      ? window.BackCoach.previewSteps(exercise.id)
      : [firstLabel, secondLabel];
    return `<figure class="exercise-diagram ${compact ? 'exercise-diagram-compact' : ''}" data-exercise-illustration="${safeText(exercise.id)}">
      ${compact || still ? '' : `<div class="exercise-diagram-toolbar"><span class="exercise-motion-note" aria-live="polite">点击播放分解动作</span><button type="button" data-motion-toggle aria-pressed="false">播放动作</button></div>`}
      <svg class="exercise-diagram-svg" viewBox="0 0 600 198" role="img" aria-label="${safeName}${still ? '姿势' : '分步动作'}示意图">${firstPanel}${secondPanel}</svg>
      <div class="exercise-diagram-steps"><span class="exercise-step-start"><b>1</b>${safeText(labels[0])}</span><i aria-hidden="true">→</i><span class="exercise-step-end"><b>2</b>${safeText(labels[1])}</span></div>
      ${compact ? '' : `<figcaption><strong>动作要点</strong>${safeText(tip)}</figcaption>`}
    </figure>`;
  }

  function renderThumbnail(exercise) {
    if (window.BackCoach.ids.includes(exercise.id)) return window.BackCoach.renderThumbnail(exercise.id);
    const [, , , , pose, equipment] = guide[exercise.id] || fallback;
    return `<svg viewBox="12 5 256 155" aria-hidden="true">${drawFrame(pose, equipment)}</svg>`;
  }

  window.ExerciseIllustrations = { render, renderThumbnail };
})();
