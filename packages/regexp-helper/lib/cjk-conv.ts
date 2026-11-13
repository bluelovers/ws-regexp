/**
 * Created by user on 2019/4/9.
 */

/**
 * for cjk-conv and regexp-cjk only
 */
export function _re_cjk_conv(flags?: string, addSource?: string)
{
	flags = (flags || 'u');

	if (flags.indexOf('u') === -1)
	{
		flags += 'u';
	}

	return new RegExp(`[\\u2e80-\\u2e99\\u2e9b-\\u2ef3\\u2f00-\\u2fd5\\u3038-\\u303b\\u3400-\\u4db5\\u4E00-\\u9FFF\\u{20000}-\\u{2FA1F}${addSource || ''}]`, flags)
}

/**
 * for regexp-cjk only
 */
export function _re_cjk_conv_for_regexp_cjk(flags?: string, addSource?: string)
{
	return _re_cjk_conv(flags, 'のと㊥㊦㊤');
}
