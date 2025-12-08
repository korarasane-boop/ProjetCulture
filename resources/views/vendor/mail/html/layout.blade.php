<!DOCTYPE html>
<html lang="fr">

<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>{{ $subject ?? config('app.name') }}</title>
</head>

<body
    style="margin:0;padding:0;background-color:#f7f2ea;color:#2b0f1a;font-family:'Segoe UI','Helvetica Neue',Arial,sans-serif;">
    <table width="100%" cellpadding="0" cellspacing="0" role="presentation"
        style="background-color:#f7f2ea;padding:32px 0;">
        <tr>
            <td align="center">
                <table width="600" cellpadding="0" cellspacing="0" role="presentation"
                    style="width:100%;max-width:600px;background-color:#ffffff;border-radius:28px;overflow:hidden;box-shadow:0 20px 40px rgba(43,15,26,0.08);">
                    <tr>
                        <td style="padding:32px 40px;background:linear-gradient(135deg,#5b1a2a,#8c3147);color:#ffffff;">
                            {{ $header ?? '' }}
                        </td>
                    </tr>
                    <tr>
                        <td style="padding:40px 40px 16px 40px;">
                            {{ $slot }}
                        </td>
                    </tr>
                    @isset($subcopy)
                        <tr>
                            <td
                                style="padding:0 40px 32px 40px;color:#5c2a38;font-size:14px;line-height:22px;background-color:#fff7f2;">
                                {{ $subcopy }}
                            </td>
                        </tr>
                    @endisset
                    <tr>
                        <td
                            style="padding:32px 40px 40px 40px;background-color:#ffffff;border-top:1px solid rgba(91,26,42,0.08);">
                            {{ $footer ?? '' }}
                        </td>
                    </tr>
                </table>
            </td>
        </tr>
    </table>
</body>

</html>
