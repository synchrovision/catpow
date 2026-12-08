<?php
namespace Catpow\BlockEditor;

/**
 * PHP counterpart to InputBackgroundImage's data generators.
 */
class BackgroundImageDataGenerator{
	public static function get_css_code(string $type,array $params):string{
		$code='';
		$vars=self::get_css_vars($type,$params);
		foreach($vars as $key=>$val){
			$code.=sprintf('%s:$s;',$key,$val);
		}
		return $code;
	}
	public static function get_css_vars(string $type,array $params):array{
		$vars=[
			'--cp-background-image-type'=>$type,
			'--cp-background-image-params'=>empty($params)?'{}':json_encode($params),
		];
		foreach(self::get_data($type,$params) as $key=>$val){
			$vars['--cp-background-image-'.$key]=is_array($val)?implode("\n",$val):$val;
		}
		return $vars;
	}
	public static function get_data(string $type,array $params):array{
		if($type==='prepared'){return ['image'=>[]];}
		if($type==='custom'){return self::get_custom_data($params);}
		if(!in_array($type,['stripe','grid','check','ripple','dots','air','bubble','ice'],true)){return [];}

		$base=self::get_base_gradient_code($params);
		$alpha=(float)($params['alpha'] ?? 25);
		$invert=!empty($params['invert']);
		$r=(float)($params['r'] ?? 0);
		$w1=(float)($params['w1'] ?? 50);
		$w2=(float)($params['w2'] ?? 50);
		$period=$w1+$w2;
		$white='rgba(255,255,255,'.($alpha/100).')';

		switch($type){
			case 'stripe':
			case 'ripple':
				$x=(float)($params['position']['x'] ?? 50);
				$y=(float)($params['position']['y'] ?? 50);
				$gradient=$type==='stripe'?"repeating-linear-gradient({$r}deg,":"repeating-radial-gradient(circle at {$x}% {$y}%,";
				return [
					'image'=>[$gradient."#0000,#0000 {$w1}px,{$white} {$w1}px,{$white} {$period}px)",$base],
					'size'=>['cover'],
					'blendmode'=>['screen','normal']
				];
			case 'check':
				$r1=(float)($params['r1'] ?? 0);
				$r2=(float)($params['r2'] ?? 90);
				$w=(float)($params['w'] ?? 50);
				$width=$w*2;
				$shade='rgba(0,0,0,'.(1-$alpha/100).')';
				return [
					'image'=>[
						$base,"linear-gradient($shade,$shade)",
						"repeating-linear-gradient({$r1}deg,#000,#000 {$w}px,#fff {$w}px,#fff {$width}px)",
						"repeating-linear-gradient({$r2}deg,#000,#000 {$w}px,#fff {$w}px,#fff {$width}px)"
					],
					'size'=>['cover'],
					'blendmode'=>['screen','multiply','difference','normal']
				];
			case 'dots':
				$contrast=(float)($params['contrast'] ?? 50);
				$c1=$invert?'#000':'#fff';
				$c2=$invert?'#fff':'#000';
				$l1=floor($alpha/100*255);
				$l2=floor($alpha*(100-$contrast)/10000*255);
				if($invert){
					$l1=255-$l1;
					$l2=255-$l2;
				}
				return [
					'image'=>[
						$base,
						"radial-gradient(circle at center, $c1, $c1 {$w1}%, $c2 {$w1}%, $c2)",
						"linear-gradient({$r}deg,rgb($l1,$l1,$l1),rgb($l2,$l2,$l2),rgb($l2,$l2,$l2),rgb($l1,$l1,$l1))"
					],
					'size'=>['cover',"{$w2}px {$w2}px",'cover'],
					'repeat'=>['no-repeat','repeat','no-repeat'],
					'blendmode'=>['screen',$invert?'screen':'multiply','normal']
				];
		}

		$rgb=$invert?'0,0,0':'255,255,255';
		$clear="rgba($rgb,0)";
		$tint="rgba($rgb,".($alpha/100).')';
		$image=[];
		$blendmode=[];
		if($type==='grid'){
			foreach([$r,$r+90] as $angle){
				$image[]="repeating-linear-gradient({$angle}deg,$clear,$clear {$w1}px,$tint {$w1}px,$tint {$period}px)";
				$blendmode[]=$invert?'multiply':'screen';
			}
		}
		else{
			$rand=self::get_random_generator((int)($params['seed'] ?? 88675123));
			$w=(float)($params['w'] ?? 50);
			$h=(float)($params['h'] ?? 50);
			$count=min(10,(float)($params['a'] ?? 5));
			for($i=0;$i<$count;$i++){
				switch($type){
					case 'air':
						$radius=50+$w+$rand(0,$w/4);
						$angle=($r+$rand(-30,30))/180*M_PI+M_PI*($i%2);
						$offset=$radius+$rand(-$h,$h);
						$x=50+sin($angle)*$offset;
						$y=50+cos($angle)*$offset;
						$start=99-2000/$radius;
						$end=$i%4<2?99:$start;
						$image[]="radial-gradient({$radius}% {$radius}% at {$x}% {$y}%,$clear,$clear {$start}%,$tint {$end}%,$clear 99%)";
						break;
					case 'bubble':
						$size=10+$w/4+$rand(0,floor($w/8));
						$x=$rand(-$w,100+$w);
						$y=$rand(-$w,100+$w);
						$start=$size-$size/5;
						$image[]="radial-gradient(circle farthest-side at {$x}% {$y}%,$clear,$clear {$start}%,$tint {$size}%,$clear {$size}%,$clear 100%)";
						break;
					case 'ice':
						$range=$h/10*9;
						$angle=$r+$rand(-$range,$range);
						$stop=$rand(10,90);
						$image[]="linear-gradient({$angle}deg,$clear,$clear {$stop}%,$tint {$stop}%,$clear,$clear)";
						break;
				}
				$blendmode[]=$invert?'multiply':'overlay';
			}
		}
		$image[]=$invert?'linear-gradient(#fff, #fff)':$base;
		$blendmode[]='normal';
		if($invert){
			array_unshift($image,$base);
			array_unshift($blendmode,'screen');
		}
		$data=['image'=>$image,'size'=>['cover'],'blendmode'=>$blendmode];
		if($type==='bubble'){$data['repeat']=['no-repeat'];}
		return $data;
	}

	private static function get_custom_data(array $params):array{
		$url=str_replace(["\\","'","\n","\r","\f"],["\\\\","\\'","\\a ","\\d ","\\c "],(string)($params['image']['url'] ?? ''));
		$size=$params['size']['type'] ?? $params['size'] ?? 'cover';
		$size=match($size){
			'custom'=>(float)($params['size']['value'] ?? 300).'px',
			'contain'=>'contain',
			default=>'cover'
		};
		$x=(float)($params['position']['x'] ?? 50);
		$y=(float)($params['position']['y'] ?? 50);
		return [
			'image'=>["url('$url')"],
			'size'=>[$size],
			'position'=>["{$x}% {$y}%"],
			'repeat'=>[$params['repeat'] ?? 'repeat'],
			'blendmode'=>['normal']
		];
	}

	private static function get_base_gradient_code(array $params):string{
		$accent=$params['useAccentColor'] ?? true;
		$invertible=$params['useInvertibleColor'] ?? true;
		$key=$params['colorKey'] ?? ($invertible?($accent?'sx':'bx'):($accent?'a':'m'));
		$color=self::translate_color($key);
		$rotate=(float)($params['baseGradientRotate'] ?? 0);
		$range=(float)($params['baseGradientRange'] ?? 60);
		return "linear-gradient({$rotate}deg in oklch,$color,oklch(from $color l c calc(h + $range)))";
	}

	private static function translate_color(string $color):string{
		if($color==='wp'){return 'var(--wp-admin-theme-color)';}
		$tone_key='(?:[bsthmaielr]x?|lt|lst|sh|shd)';
		if(preg_match('/^('.$tone_key.')(_|--)?(-?\d+)?$/D',$color,$matches)){
			[, $key]=$matches;
			$separator=$matches[2] ?? '';
			$number=$matches[3] ?? '';
			$prefix="--cp-tones-$key";
			$hue="var($prefix-h)";
			if($number!==''){
				if($separator==='--'){$hue=$number;}
				elseif($number!=='0' && $number!=='6'){
					$scope=$separator==='_'?'container':'root';
					$offset=(int)$number-6;
					$hue="calc(var(--cp-$scope-tones-$key-h) + var(--cp-tones-hr) * $offset + var(--cp-tones-hs))";
				}
			}
			return "oklch(var($prefix-l) var($prefix-c) $hue / var($prefix-a))";
		}
		if(preg_match('/^('.$tone_key.')-('.$tone_key.')$/D',$color,$matches)){
			[, $first,$second]=$matches;
			$mix=static fn($part)=>"calc(var(--cp-tones-$first-$part) * 0.5 + var(--cp-tones-$second-$part) * 0.5)";
			return 'oklch('.$mix('l').' '.$mix('c').' '.$mix('h').' / '.$mix('a').')';
		}
		return $color;
	}

	private static function get_random_generator(int $seed):\Closure{
		$x=123456789;
		$y=362436069;
		$z=521288629;
		$w=$seed & 0xffffffff;
		return static function(float $min,float $max) use(&$x,&$y,&$z,&$w):float{
			// Work with unsigned 32-bit words to match JavaScript's >>> operator.
			$t=($x ^ ($x << 11)) & 0xffffffff;
			[$x,$y,$z]=[$y,$z,$w];
			$w=$w ^ ($w >> 19) ^ $t ^ ($t >> 8);
			$signed=$w>=0x80000000?$w-0x100000000:$w;
			return $min+fmod(abs($signed),$max+1-$min);
		};
	}
}
