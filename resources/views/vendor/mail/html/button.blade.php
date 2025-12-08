@props(['url', 'color' => '#ffffff'])
<table class="button" width="100%" cellpadding="0" cellspacing="0" role="presentation">
    <tr>
        <td align="center">
            <a href="{{ $url }}"
                style="display:inline-flex;align-items:center;gap:8px;padding:14px 28px;border-radius:999px;font-size:14px;font-weight:600;text-decoration:none;background:linear-gradient(135deg,#5b1a2a,#8c3147);color:#ffffff;box-shadow:0 8px 20px rgba(91,26,42,0.25);">
                {{ $slot }}
            </a>
        </td>
    </tr>
</table>
