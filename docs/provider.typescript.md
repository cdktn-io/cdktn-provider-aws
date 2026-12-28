# `provider` Submodule <a name="`provider` Submodule" id="@cdktn/provider-aws.provider"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### AwsProvider <a name="AwsProvider" id="@cdktn/provider-aws.provider.AwsProvider"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable

Represents a {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs | aws}.

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.provider.AwsProvider.Initializer"></a>

```typescript
import { provider } from '@cdktn/provider-aws'

new provider.AwsProvider(scope: Construct, id: string, config?: AwsProviderConfig)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.Initializer.parameter.id">id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig">AwsProviderConfig</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-aws.provider.AwsProvider.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-aws.provider.AwsProvider.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Optional</sup> <a name="config" id="@cdktn/provider-aws.provider.AwsProvider.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-aws.provider.AwsProviderConfig">AwsProviderConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.toHclTerraform">toHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetAccessKey">resetAccessKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetAlias">resetAlias</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetAllowedAccountIds">resetAllowedAccountIds</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetAssumeRole">resetAssumeRole</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetAssumeRoleWithWebIdentity">resetAssumeRoleWithWebIdentity</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetCustomCaBundle">resetCustomCaBundle</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetDefaultTags">resetDefaultTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetEc2MetadataServiceEndpoint">resetEc2MetadataServiceEndpoint</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetEc2MetadataServiceEndpointMode">resetEc2MetadataServiceEndpointMode</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetEndpoints">resetEndpoints</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetForbiddenAccountIds">resetForbiddenAccountIds</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetHttpProxy">resetHttpProxy</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetHttpsProxy">resetHttpsProxy</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetIgnoreTags">resetIgnoreTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetInsecure">resetInsecure</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetMaxRetries">resetMaxRetries</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetNoProxy">resetNoProxy</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetProfile">resetProfile</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetRegion">resetRegion</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetRetryMode">resetRetryMode</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetS3UsEast1RegionalEndpoint">resetS3UsEast1RegionalEndpoint</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetS3UsePathStyle">resetS3UsePathStyle</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetSecretKey">resetSecretKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetSharedConfigFiles">resetSharedConfigFiles</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetSharedCredentialsFiles">resetSharedCredentialsFiles</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetSkipCredentialsValidation">resetSkipCredentialsValidation</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetSkipMetadataApiCheck">resetSkipMetadataApiCheck</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetSkipRegionValidation">resetSkipRegionValidation</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetSkipRequestingAccountId">resetSkipRequestingAccountId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetStsRegion">resetStsRegion</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetTagPolicyCompliance">resetTagPolicyCompliance</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetToken">resetToken</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetTokenBucketRateLimiterCapacity">resetTokenBucketRateLimiterCapacity</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetUseDualstackEndpoint">resetUseDualstackEndpoint</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetUseFipsEndpoint">resetUseFipsEndpoint</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetUserAgent">resetUserAgent</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-aws.provider.AwsProvider.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-aws.provider.AwsProvider.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-aws.provider.AwsProvider.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-aws.provider.AwsProvider.addOverride"></a>

```typescript
public addOverride(path: string, value: any): void
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-aws.provider.AwsProvider.addOverride.parameter.path"></a>

- *Type:* string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.provider.AwsProvider.addOverride.parameter.value"></a>

- *Type:* any

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-aws.provider.AwsProvider.overrideLogicalId"></a>

```typescript
public overrideLogicalId(newLogicalId: string): void
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-aws.provider.AwsProvider.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-aws.provider.AwsProvider.resetOverrideLogicalId"></a>

```typescript
public resetOverrideLogicalId(): void
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-aws.provider.AwsProvider.toHclTerraform"></a>

```typescript
public toHclTerraform(): any
```

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-aws.provider.AwsProvider.toMetadata"></a>

```typescript
public toMetadata(): any
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-aws.provider.AwsProvider.toTerraform"></a>

```typescript
public toTerraform(): any
```

Adds this resource to the terraform JSON output.

##### `resetAccessKey` <a name="resetAccessKey" id="@cdktn/provider-aws.provider.AwsProvider.resetAccessKey"></a>

```typescript
public resetAccessKey(): void
```

##### `resetAlias` <a name="resetAlias" id="@cdktn/provider-aws.provider.AwsProvider.resetAlias"></a>

```typescript
public resetAlias(): void
```

##### `resetAllowedAccountIds` <a name="resetAllowedAccountIds" id="@cdktn/provider-aws.provider.AwsProvider.resetAllowedAccountIds"></a>

```typescript
public resetAllowedAccountIds(): void
```

##### `resetAssumeRole` <a name="resetAssumeRole" id="@cdktn/provider-aws.provider.AwsProvider.resetAssumeRole"></a>

```typescript
public resetAssumeRole(): void
```

##### `resetAssumeRoleWithWebIdentity` <a name="resetAssumeRoleWithWebIdentity" id="@cdktn/provider-aws.provider.AwsProvider.resetAssumeRoleWithWebIdentity"></a>

```typescript
public resetAssumeRoleWithWebIdentity(): void
```

##### `resetCustomCaBundle` <a name="resetCustomCaBundle" id="@cdktn/provider-aws.provider.AwsProvider.resetCustomCaBundle"></a>

```typescript
public resetCustomCaBundle(): void
```

##### `resetDefaultTags` <a name="resetDefaultTags" id="@cdktn/provider-aws.provider.AwsProvider.resetDefaultTags"></a>

```typescript
public resetDefaultTags(): void
```

##### `resetEc2MetadataServiceEndpoint` <a name="resetEc2MetadataServiceEndpoint" id="@cdktn/provider-aws.provider.AwsProvider.resetEc2MetadataServiceEndpoint"></a>

```typescript
public resetEc2MetadataServiceEndpoint(): void
```

##### `resetEc2MetadataServiceEndpointMode` <a name="resetEc2MetadataServiceEndpointMode" id="@cdktn/provider-aws.provider.AwsProvider.resetEc2MetadataServiceEndpointMode"></a>

```typescript
public resetEc2MetadataServiceEndpointMode(): void
```

##### `resetEndpoints` <a name="resetEndpoints" id="@cdktn/provider-aws.provider.AwsProvider.resetEndpoints"></a>

```typescript
public resetEndpoints(): void
```

##### `resetForbiddenAccountIds` <a name="resetForbiddenAccountIds" id="@cdktn/provider-aws.provider.AwsProvider.resetForbiddenAccountIds"></a>

```typescript
public resetForbiddenAccountIds(): void
```

##### `resetHttpProxy` <a name="resetHttpProxy" id="@cdktn/provider-aws.provider.AwsProvider.resetHttpProxy"></a>

```typescript
public resetHttpProxy(): void
```

##### `resetHttpsProxy` <a name="resetHttpsProxy" id="@cdktn/provider-aws.provider.AwsProvider.resetHttpsProxy"></a>

```typescript
public resetHttpsProxy(): void
```

##### `resetIgnoreTags` <a name="resetIgnoreTags" id="@cdktn/provider-aws.provider.AwsProvider.resetIgnoreTags"></a>

```typescript
public resetIgnoreTags(): void
```

##### `resetInsecure` <a name="resetInsecure" id="@cdktn/provider-aws.provider.AwsProvider.resetInsecure"></a>

```typescript
public resetInsecure(): void
```

##### `resetMaxRetries` <a name="resetMaxRetries" id="@cdktn/provider-aws.provider.AwsProvider.resetMaxRetries"></a>

```typescript
public resetMaxRetries(): void
```

##### `resetNoProxy` <a name="resetNoProxy" id="@cdktn/provider-aws.provider.AwsProvider.resetNoProxy"></a>

```typescript
public resetNoProxy(): void
```

##### `resetProfile` <a name="resetProfile" id="@cdktn/provider-aws.provider.AwsProvider.resetProfile"></a>

```typescript
public resetProfile(): void
```

##### `resetRegion` <a name="resetRegion" id="@cdktn/provider-aws.provider.AwsProvider.resetRegion"></a>

```typescript
public resetRegion(): void
```

##### `resetRetryMode` <a name="resetRetryMode" id="@cdktn/provider-aws.provider.AwsProvider.resetRetryMode"></a>

```typescript
public resetRetryMode(): void
```

##### `resetS3UsEast1RegionalEndpoint` <a name="resetS3UsEast1RegionalEndpoint" id="@cdktn/provider-aws.provider.AwsProvider.resetS3UsEast1RegionalEndpoint"></a>

```typescript
public resetS3UsEast1RegionalEndpoint(): void
```

##### `resetS3UsePathStyle` <a name="resetS3UsePathStyle" id="@cdktn/provider-aws.provider.AwsProvider.resetS3UsePathStyle"></a>

```typescript
public resetS3UsePathStyle(): void
```

##### `resetSecretKey` <a name="resetSecretKey" id="@cdktn/provider-aws.provider.AwsProvider.resetSecretKey"></a>

```typescript
public resetSecretKey(): void
```

##### `resetSharedConfigFiles` <a name="resetSharedConfigFiles" id="@cdktn/provider-aws.provider.AwsProvider.resetSharedConfigFiles"></a>

```typescript
public resetSharedConfigFiles(): void
```

##### `resetSharedCredentialsFiles` <a name="resetSharedCredentialsFiles" id="@cdktn/provider-aws.provider.AwsProvider.resetSharedCredentialsFiles"></a>

```typescript
public resetSharedCredentialsFiles(): void
```

##### `resetSkipCredentialsValidation` <a name="resetSkipCredentialsValidation" id="@cdktn/provider-aws.provider.AwsProvider.resetSkipCredentialsValidation"></a>

```typescript
public resetSkipCredentialsValidation(): void
```

##### `resetSkipMetadataApiCheck` <a name="resetSkipMetadataApiCheck" id="@cdktn/provider-aws.provider.AwsProvider.resetSkipMetadataApiCheck"></a>

```typescript
public resetSkipMetadataApiCheck(): void
```

##### `resetSkipRegionValidation` <a name="resetSkipRegionValidation" id="@cdktn/provider-aws.provider.AwsProvider.resetSkipRegionValidation"></a>

```typescript
public resetSkipRegionValidation(): void
```

##### `resetSkipRequestingAccountId` <a name="resetSkipRequestingAccountId" id="@cdktn/provider-aws.provider.AwsProvider.resetSkipRequestingAccountId"></a>

```typescript
public resetSkipRequestingAccountId(): void
```

##### `resetStsRegion` <a name="resetStsRegion" id="@cdktn/provider-aws.provider.AwsProvider.resetStsRegion"></a>

```typescript
public resetStsRegion(): void
```

##### `resetTagPolicyCompliance` <a name="resetTagPolicyCompliance" id="@cdktn/provider-aws.provider.AwsProvider.resetTagPolicyCompliance"></a>

```typescript
public resetTagPolicyCompliance(): void
```

##### `resetToken` <a name="resetToken" id="@cdktn/provider-aws.provider.AwsProvider.resetToken"></a>

```typescript
public resetToken(): void
```

##### `resetTokenBucketRateLimiterCapacity` <a name="resetTokenBucketRateLimiterCapacity" id="@cdktn/provider-aws.provider.AwsProvider.resetTokenBucketRateLimiterCapacity"></a>

```typescript
public resetTokenBucketRateLimiterCapacity(): void
```

##### `resetUseDualstackEndpoint` <a name="resetUseDualstackEndpoint" id="@cdktn/provider-aws.provider.AwsProvider.resetUseDualstackEndpoint"></a>

```typescript
public resetUseDualstackEndpoint(): void
```

##### `resetUseFipsEndpoint` <a name="resetUseFipsEndpoint" id="@cdktn/provider-aws.provider.AwsProvider.resetUseFipsEndpoint"></a>

```typescript
public resetUseFipsEndpoint(): void
```

##### `resetUserAgent` <a name="resetUserAgent" id="@cdktn/provider-aws.provider.AwsProvider.resetUserAgent"></a>

```typescript
public resetUserAgent(): void
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.isTerraformProvider">isTerraformProvider</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a AwsProvider resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-aws.provider.AwsProvider.isConstruct"></a>

```typescript
import { provider } from '@cdktn/provider-aws'

provider.AwsProvider.isConstruct(x: any)
```

Checks if `x` is a construct.

Use this method instead of `instanceof` to properly detect `Construct`
instances, even when the construct library is symlinked.

Explanation: in JavaScript, multiple copies of the `constructs` library on
disk are seen as independent, completely different libraries. As a
consequence, the class `Construct` in each copy of the `constructs` library
is seen as a different class, and an instance of one class will not test as
`instanceof` the other class. `npm install` will not create installations
like this, but users may manually symlink construct libraries together or
use a monorepo tool: in those cases, multiple copies of the `constructs`
library can be accidentally installed, and `instanceof` will behave
unpredictably. It is safest to avoid using `instanceof`, and using
this type-testing method instead.

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-aws.provider.AwsProvider.isConstruct.parameter.x"></a>

- *Type:* any

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-aws.provider.AwsProvider.isTerraformElement"></a>

```typescript
import { provider } from '@cdktn/provider-aws'

provider.AwsProvider.isTerraformElement(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-aws.provider.AwsProvider.isTerraformElement.parameter.x"></a>

- *Type:* any

---

##### `isTerraformProvider` <a name="isTerraformProvider" id="@cdktn/provider-aws.provider.AwsProvider.isTerraformProvider"></a>

```typescript
import { provider } from '@cdktn/provider-aws'

provider.AwsProvider.isTerraformProvider(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-aws.provider.AwsProvider.isTerraformProvider.parameter.x"></a>

- *Type:* any

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-aws.provider.AwsProvider.generateConfigForImport"></a>

```typescript
import { provider } from '@cdktn/provider-aws'

provider.AwsProvider.generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: TerraformProvider)
```

Generates CDKTN code for importing a AwsProvider resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-aws.provider.AwsProvider.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-aws.provider.AwsProvider.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the AwsProvider to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-aws.provider.AwsProvider.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing AwsProvider that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-aws.provider.AwsProvider.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the AwsProvider to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.cdktfStack">cdktfStack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.metaAttributes">metaAttributes</a></code> | <code>{[ key: string ]: any}</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.terraformResourceType">terraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.terraformProviderSource">terraformProviderSource</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.alias">alias</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.functions">functions</a></code> | <code>@cdktn/provider-aws.providerFunctions.AwsProviderFunctions</code> | Provider-defined functions of the aws provider. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.accessKeyInput">accessKeyInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.aliasInput">aliasInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.allowedAccountIdsInput">allowedAccountIdsInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.assumeRoleInput">assumeRoleInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-aws.provider.AwsProviderAssumeRole">AwsProviderAssumeRole</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.assumeRoleWithWebIdentityInput">assumeRoleWithWebIdentityInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-aws.provider.AwsProviderAssumeRoleWithWebIdentity">AwsProviderAssumeRoleWithWebIdentity</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.customCaBundleInput">customCaBundleInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.defaultTagsInput">defaultTagsInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-aws.provider.AwsProviderDefaultTags">AwsProviderDefaultTags</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.ec2MetadataServiceEndpointInput">ec2MetadataServiceEndpointInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.ec2MetadataServiceEndpointModeInput">ec2MetadataServiceEndpointModeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.endpointsInput">endpointsInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints">AwsProviderEndpoints</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.forbiddenAccountIdsInput">forbiddenAccountIdsInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.httpProxyInput">httpProxyInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.httpsProxyInput">httpsProxyInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.ignoreTagsInput">ignoreTagsInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-aws.provider.AwsProviderIgnoreTags">AwsProviderIgnoreTags</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.insecureInput">insecureInput</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.maxRetriesInput">maxRetriesInput</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.noProxyInput">noProxyInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.profileInput">profileInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.regionInput">regionInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.retryModeInput">retryModeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.s3UsEast1RegionalEndpointInput">s3UsEast1RegionalEndpointInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.s3UsePathStyleInput">s3UsePathStyleInput</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.secretKeyInput">secretKeyInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.sharedConfigFilesInput">sharedConfigFilesInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.sharedCredentialsFilesInput">sharedCredentialsFilesInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.skipCredentialsValidationInput">skipCredentialsValidationInput</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.skipMetadataApiCheckInput">skipMetadataApiCheckInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.skipRegionValidationInput">skipRegionValidationInput</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.skipRequestingAccountIdInput">skipRequestingAccountIdInput</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.stsRegionInput">stsRegionInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.tagPolicyComplianceInput">tagPolicyComplianceInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.tokenBucketRateLimiterCapacityInput">tokenBucketRateLimiterCapacityInput</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.tokenInput">tokenInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.useDualstackEndpointInput">useDualstackEndpointInput</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.useFipsEndpointInput">useFipsEndpointInput</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.userAgentInput">userAgentInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.accessKey">accessKey</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.allowedAccountIds">allowedAccountIds</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.assumeRole">assumeRole</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-aws.provider.AwsProviderAssumeRole">AwsProviderAssumeRole</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.assumeRoleWithWebIdentity">assumeRoleWithWebIdentity</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-aws.provider.AwsProviderAssumeRoleWithWebIdentity">AwsProviderAssumeRoleWithWebIdentity</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.customCaBundle">customCaBundle</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.defaultTags">defaultTags</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-aws.provider.AwsProviderDefaultTags">AwsProviderDefaultTags</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.ec2MetadataServiceEndpoint">ec2MetadataServiceEndpoint</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.ec2MetadataServiceEndpointMode">ec2MetadataServiceEndpointMode</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.endpoints">endpoints</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints">AwsProviderEndpoints</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.forbiddenAccountIds">forbiddenAccountIds</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.httpProxy">httpProxy</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.httpsProxy">httpsProxy</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.ignoreTags">ignoreTags</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-aws.provider.AwsProviderIgnoreTags">AwsProviderIgnoreTags</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.insecure">insecure</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.maxRetries">maxRetries</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.noProxy">noProxy</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.profile">profile</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.region">region</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.retryMode">retryMode</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.s3UsEast1RegionalEndpoint">s3UsEast1RegionalEndpoint</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.s3UsePathStyle">s3UsePathStyle</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.secretKey">secretKey</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.sharedConfigFiles">sharedConfigFiles</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.sharedCredentialsFiles">sharedCredentialsFiles</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.skipCredentialsValidation">skipCredentialsValidation</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.skipMetadataApiCheck">skipMetadataApiCheck</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.skipRegionValidation">skipRegionValidation</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.skipRequestingAccountId">skipRequestingAccountId</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.stsRegion">stsRegion</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.tagPolicyCompliance">tagPolicyCompliance</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.token">token</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.tokenBucketRateLimiterCapacity">tokenBucketRateLimiterCapacity</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.useDualstackEndpoint">useDualstackEndpoint</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.useFipsEndpoint">useFipsEndpoint</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.userAgent">userAgent</a></code> | <code>string[]</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-aws.provider.AwsProvider.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-aws.provider.AwsProvider.property.cdktfStack"></a>

```typescript
public readonly cdktfStack: TerraformStack;
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-aws.provider.AwsProvider.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-aws.provider.AwsProvider.property.friendlyUniqueId"></a>

```typescript
public readonly friendlyUniqueId: string;
```

- *Type:* string

---

##### `metaAttributes`<sup>Required</sup> <a name="metaAttributes" id="@cdktn/provider-aws.provider.AwsProvider.property.metaAttributes"></a>

```typescript
public readonly metaAttributes: {[ key: string ]: any};
```

- *Type:* {[ key: string ]: any}

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-aws.provider.AwsProvider.property.terraformResourceType"></a>

```typescript
public readonly terraformResourceType: string;
```

- *Type:* string

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-aws.provider.AwsProvider.property.terraformGeneratorMetadata"></a>

```typescript
public readonly terraformGeneratorMetadata: TerraformProviderGeneratorMetadata;
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `terraformProviderSource`<sup>Optional</sup> <a name="terraformProviderSource" id="@cdktn/provider-aws.provider.AwsProvider.property.terraformProviderSource"></a>

```typescript
public readonly terraformProviderSource: string;
```

- *Type:* string

---

##### `alias`<sup>Optional</sup> <a name="alias" id="@cdktn/provider-aws.provider.AwsProvider.property.alias"></a>

```typescript
public readonly alias: string;
```

- *Type:* string

---

##### `functions`<sup>Required</sup> <a name="functions" id="@cdktn/provider-aws.provider.AwsProvider.property.functions"></a>

```typescript
public readonly functions: AwsProviderFunctions;
```

- *Type:* @cdktn/provider-aws.providerFunctions.AwsProviderFunctions

Provider-defined functions of the aws provider.

---

##### `accessKeyInput`<sup>Optional</sup> <a name="accessKeyInput" id="@cdktn/provider-aws.provider.AwsProvider.property.accessKeyInput"></a>

```typescript
public readonly accessKeyInput: string;
```

- *Type:* string

---

##### `aliasInput`<sup>Optional</sup> <a name="aliasInput" id="@cdktn/provider-aws.provider.AwsProvider.property.aliasInput"></a>

```typescript
public readonly aliasInput: string;
```

- *Type:* string

---

##### `allowedAccountIdsInput`<sup>Optional</sup> <a name="allowedAccountIdsInput" id="@cdktn/provider-aws.provider.AwsProvider.property.allowedAccountIdsInput"></a>

```typescript
public readonly allowedAccountIdsInput: string[];
```

- *Type:* string[]

---

##### `assumeRoleInput`<sup>Optional</sup> <a name="assumeRoleInput" id="@cdktn/provider-aws.provider.AwsProvider.property.assumeRoleInput"></a>

```typescript
public readonly assumeRoleInput: IResolvable | AwsProviderAssumeRole[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-aws.provider.AwsProviderAssumeRole">AwsProviderAssumeRole</a>[]

---

##### `assumeRoleWithWebIdentityInput`<sup>Optional</sup> <a name="assumeRoleWithWebIdentityInput" id="@cdktn/provider-aws.provider.AwsProvider.property.assumeRoleWithWebIdentityInput"></a>

```typescript
public readonly assumeRoleWithWebIdentityInput: IResolvable | AwsProviderAssumeRoleWithWebIdentity[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-aws.provider.AwsProviderAssumeRoleWithWebIdentity">AwsProviderAssumeRoleWithWebIdentity</a>[]

---

##### `customCaBundleInput`<sup>Optional</sup> <a name="customCaBundleInput" id="@cdktn/provider-aws.provider.AwsProvider.property.customCaBundleInput"></a>

```typescript
public readonly customCaBundleInput: string;
```

- *Type:* string

---

##### `defaultTagsInput`<sup>Optional</sup> <a name="defaultTagsInput" id="@cdktn/provider-aws.provider.AwsProvider.property.defaultTagsInput"></a>

```typescript
public readonly defaultTagsInput: IResolvable | AwsProviderDefaultTags[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-aws.provider.AwsProviderDefaultTags">AwsProviderDefaultTags</a>[]

---

##### `ec2MetadataServiceEndpointInput`<sup>Optional</sup> <a name="ec2MetadataServiceEndpointInput" id="@cdktn/provider-aws.provider.AwsProvider.property.ec2MetadataServiceEndpointInput"></a>

```typescript
public readonly ec2MetadataServiceEndpointInput: string;
```

- *Type:* string

---

##### `ec2MetadataServiceEndpointModeInput`<sup>Optional</sup> <a name="ec2MetadataServiceEndpointModeInput" id="@cdktn/provider-aws.provider.AwsProvider.property.ec2MetadataServiceEndpointModeInput"></a>

```typescript
public readonly ec2MetadataServiceEndpointModeInput: string;
```

- *Type:* string

---

##### `endpointsInput`<sup>Optional</sup> <a name="endpointsInput" id="@cdktn/provider-aws.provider.AwsProvider.property.endpointsInput"></a>

```typescript
public readonly endpointsInput: IResolvable | AwsProviderEndpoints[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints">AwsProviderEndpoints</a>[]

---

##### `forbiddenAccountIdsInput`<sup>Optional</sup> <a name="forbiddenAccountIdsInput" id="@cdktn/provider-aws.provider.AwsProvider.property.forbiddenAccountIdsInput"></a>

```typescript
public readonly forbiddenAccountIdsInput: string[];
```

- *Type:* string[]

---

##### `httpProxyInput`<sup>Optional</sup> <a name="httpProxyInput" id="@cdktn/provider-aws.provider.AwsProvider.property.httpProxyInput"></a>

```typescript
public readonly httpProxyInput: string;
```

- *Type:* string

---

##### `httpsProxyInput`<sup>Optional</sup> <a name="httpsProxyInput" id="@cdktn/provider-aws.provider.AwsProvider.property.httpsProxyInput"></a>

```typescript
public readonly httpsProxyInput: string;
```

- *Type:* string

---

##### `ignoreTagsInput`<sup>Optional</sup> <a name="ignoreTagsInput" id="@cdktn/provider-aws.provider.AwsProvider.property.ignoreTagsInput"></a>

```typescript
public readonly ignoreTagsInput: IResolvable | AwsProviderIgnoreTags[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-aws.provider.AwsProviderIgnoreTags">AwsProviderIgnoreTags</a>[]

---

##### `insecureInput`<sup>Optional</sup> <a name="insecureInput" id="@cdktn/provider-aws.provider.AwsProvider.property.insecureInput"></a>

```typescript
public readonly insecureInput: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `maxRetriesInput`<sup>Optional</sup> <a name="maxRetriesInput" id="@cdktn/provider-aws.provider.AwsProvider.property.maxRetriesInput"></a>

```typescript
public readonly maxRetriesInput: number;
```

- *Type:* number

---

##### `noProxyInput`<sup>Optional</sup> <a name="noProxyInput" id="@cdktn/provider-aws.provider.AwsProvider.property.noProxyInput"></a>

```typescript
public readonly noProxyInput: string;
```

- *Type:* string

---

##### `profileInput`<sup>Optional</sup> <a name="profileInput" id="@cdktn/provider-aws.provider.AwsProvider.property.profileInput"></a>

```typescript
public readonly profileInput: string;
```

- *Type:* string

---

##### `regionInput`<sup>Optional</sup> <a name="regionInput" id="@cdktn/provider-aws.provider.AwsProvider.property.regionInput"></a>

```typescript
public readonly regionInput: string;
```

- *Type:* string

---

##### `retryModeInput`<sup>Optional</sup> <a name="retryModeInput" id="@cdktn/provider-aws.provider.AwsProvider.property.retryModeInput"></a>

```typescript
public readonly retryModeInput: string;
```

- *Type:* string

---

##### `s3UsEast1RegionalEndpointInput`<sup>Optional</sup> <a name="s3UsEast1RegionalEndpointInput" id="@cdktn/provider-aws.provider.AwsProvider.property.s3UsEast1RegionalEndpointInput"></a>

```typescript
public readonly s3UsEast1RegionalEndpointInput: string;
```

- *Type:* string

---

##### `s3UsePathStyleInput`<sup>Optional</sup> <a name="s3UsePathStyleInput" id="@cdktn/provider-aws.provider.AwsProvider.property.s3UsePathStyleInput"></a>

```typescript
public readonly s3UsePathStyleInput: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `secretKeyInput`<sup>Optional</sup> <a name="secretKeyInput" id="@cdktn/provider-aws.provider.AwsProvider.property.secretKeyInput"></a>

```typescript
public readonly secretKeyInput: string;
```

- *Type:* string

---

##### `sharedConfigFilesInput`<sup>Optional</sup> <a name="sharedConfigFilesInput" id="@cdktn/provider-aws.provider.AwsProvider.property.sharedConfigFilesInput"></a>

```typescript
public readonly sharedConfigFilesInput: string[];
```

- *Type:* string[]

---

##### `sharedCredentialsFilesInput`<sup>Optional</sup> <a name="sharedCredentialsFilesInput" id="@cdktn/provider-aws.provider.AwsProvider.property.sharedCredentialsFilesInput"></a>

```typescript
public readonly sharedCredentialsFilesInput: string[];
```

- *Type:* string[]

---

##### `skipCredentialsValidationInput`<sup>Optional</sup> <a name="skipCredentialsValidationInput" id="@cdktn/provider-aws.provider.AwsProvider.property.skipCredentialsValidationInput"></a>

```typescript
public readonly skipCredentialsValidationInput: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `skipMetadataApiCheckInput`<sup>Optional</sup> <a name="skipMetadataApiCheckInput" id="@cdktn/provider-aws.provider.AwsProvider.property.skipMetadataApiCheckInput"></a>

```typescript
public readonly skipMetadataApiCheckInput: string;
```

- *Type:* string

---

##### `skipRegionValidationInput`<sup>Optional</sup> <a name="skipRegionValidationInput" id="@cdktn/provider-aws.provider.AwsProvider.property.skipRegionValidationInput"></a>

```typescript
public readonly skipRegionValidationInput: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `skipRequestingAccountIdInput`<sup>Optional</sup> <a name="skipRequestingAccountIdInput" id="@cdktn/provider-aws.provider.AwsProvider.property.skipRequestingAccountIdInput"></a>

```typescript
public readonly skipRequestingAccountIdInput: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `stsRegionInput`<sup>Optional</sup> <a name="stsRegionInput" id="@cdktn/provider-aws.provider.AwsProvider.property.stsRegionInput"></a>

```typescript
public readonly stsRegionInput: string;
```

- *Type:* string

---

##### `tagPolicyComplianceInput`<sup>Optional</sup> <a name="tagPolicyComplianceInput" id="@cdktn/provider-aws.provider.AwsProvider.property.tagPolicyComplianceInput"></a>

```typescript
public readonly tagPolicyComplianceInput: string;
```

- *Type:* string

---

##### `tokenBucketRateLimiterCapacityInput`<sup>Optional</sup> <a name="tokenBucketRateLimiterCapacityInput" id="@cdktn/provider-aws.provider.AwsProvider.property.tokenBucketRateLimiterCapacityInput"></a>

```typescript
public readonly tokenBucketRateLimiterCapacityInput: number;
```

- *Type:* number

---

##### `tokenInput`<sup>Optional</sup> <a name="tokenInput" id="@cdktn/provider-aws.provider.AwsProvider.property.tokenInput"></a>

```typescript
public readonly tokenInput: string;
```

- *Type:* string

---

##### `useDualstackEndpointInput`<sup>Optional</sup> <a name="useDualstackEndpointInput" id="@cdktn/provider-aws.provider.AwsProvider.property.useDualstackEndpointInput"></a>

```typescript
public readonly useDualstackEndpointInput: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `useFipsEndpointInput`<sup>Optional</sup> <a name="useFipsEndpointInput" id="@cdktn/provider-aws.provider.AwsProvider.property.useFipsEndpointInput"></a>

```typescript
public readonly useFipsEndpointInput: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `userAgentInput`<sup>Optional</sup> <a name="userAgentInput" id="@cdktn/provider-aws.provider.AwsProvider.property.userAgentInput"></a>

```typescript
public readonly userAgentInput: string[];
```

- *Type:* string[]

---

##### `accessKey`<sup>Optional</sup> <a name="accessKey" id="@cdktn/provider-aws.provider.AwsProvider.property.accessKey"></a>

```typescript
public readonly accessKey: string;
```

- *Type:* string

---

##### `allowedAccountIds`<sup>Optional</sup> <a name="allowedAccountIds" id="@cdktn/provider-aws.provider.AwsProvider.property.allowedAccountIds"></a>

```typescript
public readonly allowedAccountIds: string[];
```

- *Type:* string[]

---

##### `assumeRole`<sup>Optional</sup> <a name="assumeRole" id="@cdktn/provider-aws.provider.AwsProvider.property.assumeRole"></a>

```typescript
public readonly assumeRole: IResolvable | AwsProviderAssumeRole[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-aws.provider.AwsProviderAssumeRole">AwsProviderAssumeRole</a>[]

---

##### `assumeRoleWithWebIdentity`<sup>Optional</sup> <a name="assumeRoleWithWebIdentity" id="@cdktn/provider-aws.provider.AwsProvider.property.assumeRoleWithWebIdentity"></a>

```typescript
public readonly assumeRoleWithWebIdentity: IResolvable | AwsProviderAssumeRoleWithWebIdentity[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-aws.provider.AwsProviderAssumeRoleWithWebIdentity">AwsProviderAssumeRoleWithWebIdentity</a>[]

---

##### `customCaBundle`<sup>Optional</sup> <a name="customCaBundle" id="@cdktn/provider-aws.provider.AwsProvider.property.customCaBundle"></a>

```typescript
public readonly customCaBundle: string;
```

- *Type:* string

---

##### `defaultTags`<sup>Optional</sup> <a name="defaultTags" id="@cdktn/provider-aws.provider.AwsProvider.property.defaultTags"></a>

```typescript
public readonly defaultTags: IResolvable | AwsProviderDefaultTags[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-aws.provider.AwsProviderDefaultTags">AwsProviderDefaultTags</a>[]

---

##### `ec2MetadataServiceEndpoint`<sup>Optional</sup> <a name="ec2MetadataServiceEndpoint" id="@cdktn/provider-aws.provider.AwsProvider.property.ec2MetadataServiceEndpoint"></a>

```typescript
public readonly ec2MetadataServiceEndpoint: string;
```

- *Type:* string

---

##### `ec2MetadataServiceEndpointMode`<sup>Optional</sup> <a name="ec2MetadataServiceEndpointMode" id="@cdktn/provider-aws.provider.AwsProvider.property.ec2MetadataServiceEndpointMode"></a>

```typescript
public readonly ec2MetadataServiceEndpointMode: string;
```

- *Type:* string

---

##### `endpoints`<sup>Optional</sup> <a name="endpoints" id="@cdktn/provider-aws.provider.AwsProvider.property.endpoints"></a>

```typescript
public readonly endpoints: IResolvable | AwsProviderEndpoints[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints">AwsProviderEndpoints</a>[]

---

##### `forbiddenAccountIds`<sup>Optional</sup> <a name="forbiddenAccountIds" id="@cdktn/provider-aws.provider.AwsProvider.property.forbiddenAccountIds"></a>

```typescript
public readonly forbiddenAccountIds: string[];
```

- *Type:* string[]

---

##### `httpProxy`<sup>Optional</sup> <a name="httpProxy" id="@cdktn/provider-aws.provider.AwsProvider.property.httpProxy"></a>

```typescript
public readonly httpProxy: string;
```

- *Type:* string

---

##### `httpsProxy`<sup>Optional</sup> <a name="httpsProxy" id="@cdktn/provider-aws.provider.AwsProvider.property.httpsProxy"></a>

```typescript
public readonly httpsProxy: string;
```

- *Type:* string

---

##### `ignoreTags`<sup>Optional</sup> <a name="ignoreTags" id="@cdktn/provider-aws.provider.AwsProvider.property.ignoreTags"></a>

```typescript
public readonly ignoreTags: IResolvable | AwsProviderIgnoreTags[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-aws.provider.AwsProviderIgnoreTags">AwsProviderIgnoreTags</a>[]

---

##### `insecure`<sup>Optional</sup> <a name="insecure" id="@cdktn/provider-aws.provider.AwsProvider.property.insecure"></a>

```typescript
public readonly insecure: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `maxRetries`<sup>Optional</sup> <a name="maxRetries" id="@cdktn/provider-aws.provider.AwsProvider.property.maxRetries"></a>

```typescript
public readonly maxRetries: number;
```

- *Type:* number

---

##### `noProxy`<sup>Optional</sup> <a name="noProxy" id="@cdktn/provider-aws.provider.AwsProvider.property.noProxy"></a>

```typescript
public readonly noProxy: string;
```

- *Type:* string

---

##### `profile`<sup>Optional</sup> <a name="profile" id="@cdktn/provider-aws.provider.AwsProvider.property.profile"></a>

```typescript
public readonly profile: string;
```

- *Type:* string

---

##### `region`<sup>Optional</sup> <a name="region" id="@cdktn/provider-aws.provider.AwsProvider.property.region"></a>

```typescript
public readonly region: string;
```

- *Type:* string

---

##### `retryMode`<sup>Optional</sup> <a name="retryMode" id="@cdktn/provider-aws.provider.AwsProvider.property.retryMode"></a>

```typescript
public readonly retryMode: string;
```

- *Type:* string

---

##### `s3UsEast1RegionalEndpoint`<sup>Optional</sup> <a name="s3UsEast1RegionalEndpoint" id="@cdktn/provider-aws.provider.AwsProvider.property.s3UsEast1RegionalEndpoint"></a>

```typescript
public readonly s3UsEast1RegionalEndpoint: string;
```

- *Type:* string

---

##### `s3UsePathStyle`<sup>Optional</sup> <a name="s3UsePathStyle" id="@cdktn/provider-aws.provider.AwsProvider.property.s3UsePathStyle"></a>

```typescript
public readonly s3UsePathStyle: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `secretKey`<sup>Optional</sup> <a name="secretKey" id="@cdktn/provider-aws.provider.AwsProvider.property.secretKey"></a>

```typescript
public readonly secretKey: string;
```

- *Type:* string

---

##### `sharedConfigFiles`<sup>Optional</sup> <a name="sharedConfigFiles" id="@cdktn/provider-aws.provider.AwsProvider.property.sharedConfigFiles"></a>

```typescript
public readonly sharedConfigFiles: string[];
```

- *Type:* string[]

---

##### `sharedCredentialsFiles`<sup>Optional</sup> <a name="sharedCredentialsFiles" id="@cdktn/provider-aws.provider.AwsProvider.property.sharedCredentialsFiles"></a>

```typescript
public readonly sharedCredentialsFiles: string[];
```

- *Type:* string[]

---

##### `skipCredentialsValidation`<sup>Optional</sup> <a name="skipCredentialsValidation" id="@cdktn/provider-aws.provider.AwsProvider.property.skipCredentialsValidation"></a>

```typescript
public readonly skipCredentialsValidation: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `skipMetadataApiCheck`<sup>Optional</sup> <a name="skipMetadataApiCheck" id="@cdktn/provider-aws.provider.AwsProvider.property.skipMetadataApiCheck"></a>

```typescript
public readonly skipMetadataApiCheck: string;
```

- *Type:* string

---

##### `skipRegionValidation`<sup>Optional</sup> <a name="skipRegionValidation" id="@cdktn/provider-aws.provider.AwsProvider.property.skipRegionValidation"></a>

```typescript
public readonly skipRegionValidation: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `skipRequestingAccountId`<sup>Optional</sup> <a name="skipRequestingAccountId" id="@cdktn/provider-aws.provider.AwsProvider.property.skipRequestingAccountId"></a>

```typescript
public readonly skipRequestingAccountId: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `stsRegion`<sup>Optional</sup> <a name="stsRegion" id="@cdktn/provider-aws.provider.AwsProvider.property.stsRegion"></a>

```typescript
public readonly stsRegion: string;
```

- *Type:* string

---

##### `tagPolicyCompliance`<sup>Optional</sup> <a name="tagPolicyCompliance" id="@cdktn/provider-aws.provider.AwsProvider.property.tagPolicyCompliance"></a>

```typescript
public readonly tagPolicyCompliance: string;
```

- *Type:* string

---

##### `token`<sup>Optional</sup> <a name="token" id="@cdktn/provider-aws.provider.AwsProvider.property.token"></a>

```typescript
public readonly token: string;
```

- *Type:* string

---

##### `tokenBucketRateLimiterCapacity`<sup>Optional</sup> <a name="tokenBucketRateLimiterCapacity" id="@cdktn/provider-aws.provider.AwsProvider.property.tokenBucketRateLimiterCapacity"></a>

```typescript
public readonly tokenBucketRateLimiterCapacity: number;
```

- *Type:* number

---

##### `useDualstackEndpoint`<sup>Optional</sup> <a name="useDualstackEndpoint" id="@cdktn/provider-aws.provider.AwsProvider.property.useDualstackEndpoint"></a>

```typescript
public readonly useDualstackEndpoint: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `useFipsEndpoint`<sup>Optional</sup> <a name="useFipsEndpoint" id="@cdktn/provider-aws.provider.AwsProvider.property.useFipsEndpoint"></a>

```typescript
public readonly useFipsEndpoint: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `userAgent`<sup>Optional</sup> <a name="userAgent" id="@cdktn/provider-aws.provider.AwsProvider.property.userAgent"></a>

```typescript
public readonly userAgent: string[];
```

- *Type:* string[]

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.tfResourceType">tfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-aws.provider.AwsProvider.property.tfResourceType"></a>

```typescript
public readonly tfResourceType: string;
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### AwsProviderAssumeRole <a name="AwsProviderAssumeRole" id="@cdktn/provider-aws.provider.AwsProviderAssumeRole"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.provider.AwsProviderAssumeRole.Initializer"></a>

```typescript
import { provider } from '@cdktn/provider-aws'

const awsProviderAssumeRole: provider.AwsProviderAssumeRole = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderAssumeRole.property.duration">duration</a></code> | <code>string</code> | The duration, between 15 minutes and 12 hours, of the role session. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderAssumeRole.property.externalId">externalId</a></code> | <code>string</code> | A unique identifier that might be required when you assume a role in another account. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderAssumeRole.property.policy">policy</a></code> | <code>string</code> | IAM Policy JSON describing further restricting permissions for the IAM Role being assumed. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderAssumeRole.property.policyArns">policyArns</a></code> | <code>string[]</code> | Amazon Resource Names (ARNs) of IAM Policies describing further restricting permissions for the IAM Role being assumed. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderAssumeRole.property.roleArn">roleArn</a></code> | <code>string</code> | Amazon Resource Name (ARN) of an IAM Role to assume prior to making API calls. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderAssumeRole.property.sessionName">sessionName</a></code> | <code>string</code> | An identifier for the assumed role session. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderAssumeRole.property.sourceIdentity">sourceIdentity</a></code> | <code>string</code> | Source identity specified by the principal assuming the role. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderAssumeRole.property.tags">tags</a></code> | <code>{[ key: string ]: string}</code> | Assume role session tags. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderAssumeRole.property.transitiveTagKeys">transitiveTagKeys</a></code> | <code>string[]</code> | Assume role session tag keys to pass to any subsequent sessions. |

---

##### `duration`<sup>Optional</sup> <a name="duration" id="@cdktn/provider-aws.provider.AwsProviderAssumeRole.property.duration"></a>

```typescript
public readonly duration: string;
```

- *Type:* string

The duration, between 15 minutes and 12 hours, of the role session.

Valid time units are ns, us (or µs), ms, s, h, or m.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#duration | AwsProvider#duration}

---

##### `externalId`<sup>Optional</sup> <a name="externalId" id="@cdktn/provider-aws.provider.AwsProviderAssumeRole.property.externalId"></a>

```typescript
public readonly externalId: string;
```

- *Type:* string

A unique identifier that might be required when you assume a role in another account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#external_id | AwsProvider#external_id}

---

##### `policy`<sup>Optional</sup> <a name="policy" id="@cdktn/provider-aws.provider.AwsProviderAssumeRole.property.policy"></a>

```typescript
public readonly policy: string;
```

- *Type:* string

IAM Policy JSON describing further restricting permissions for the IAM Role being assumed.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#policy | AwsProvider#policy}

---

##### `policyArns`<sup>Optional</sup> <a name="policyArns" id="@cdktn/provider-aws.provider.AwsProviderAssumeRole.property.policyArns"></a>

```typescript
public readonly policyArns: string[];
```

- *Type:* string[]

Amazon Resource Names (ARNs) of IAM Policies describing further restricting permissions for the IAM Role being assumed.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#policy_arns | AwsProvider#policy_arns}

---

##### `roleArn`<sup>Optional</sup> <a name="roleArn" id="@cdktn/provider-aws.provider.AwsProviderAssumeRole.property.roleArn"></a>

```typescript
public readonly roleArn: string;
```

- *Type:* string

Amazon Resource Name (ARN) of an IAM Role to assume prior to making API calls.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#role_arn | AwsProvider#role_arn}

---

##### `sessionName`<sup>Optional</sup> <a name="sessionName" id="@cdktn/provider-aws.provider.AwsProviderAssumeRole.property.sessionName"></a>

```typescript
public readonly sessionName: string;
```

- *Type:* string

An identifier for the assumed role session.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#session_name | AwsProvider#session_name}

---

##### `sourceIdentity`<sup>Optional</sup> <a name="sourceIdentity" id="@cdktn/provider-aws.provider.AwsProviderAssumeRole.property.sourceIdentity"></a>

```typescript
public readonly sourceIdentity: string;
```

- *Type:* string

Source identity specified by the principal assuming the role.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#source_identity | AwsProvider#source_identity}

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-aws.provider.AwsProviderAssumeRole.property.tags"></a>

```typescript
public readonly tags: {[ key: string ]: string};
```

- *Type:* {[ key: string ]: string}

Assume role session tags.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#tags | AwsProvider#tags}

---

##### `transitiveTagKeys`<sup>Optional</sup> <a name="transitiveTagKeys" id="@cdktn/provider-aws.provider.AwsProviderAssumeRole.property.transitiveTagKeys"></a>

```typescript
public readonly transitiveTagKeys: string[];
```

- *Type:* string[]

Assume role session tag keys to pass to any subsequent sessions.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#transitive_tag_keys | AwsProvider#transitive_tag_keys}

---

### AwsProviderAssumeRoleWithWebIdentity <a name="AwsProviderAssumeRoleWithWebIdentity" id="@cdktn/provider-aws.provider.AwsProviderAssumeRoleWithWebIdentity"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.provider.AwsProviderAssumeRoleWithWebIdentity.Initializer"></a>

```typescript
import { provider } from '@cdktn/provider-aws'

const awsProviderAssumeRoleWithWebIdentity: provider.AwsProviderAssumeRoleWithWebIdentity = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderAssumeRoleWithWebIdentity.property.duration">duration</a></code> | <code>string</code> | The duration, between 15 minutes and 12 hours, of the role session. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderAssumeRoleWithWebIdentity.property.policy">policy</a></code> | <code>string</code> | IAM Policy JSON describing further restricting permissions for the IAM Role being assumed. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderAssumeRoleWithWebIdentity.property.policyArns">policyArns</a></code> | <code>string[]</code> | Amazon Resource Names (ARNs) of IAM Policies describing further restricting permissions for the IAM Role being assumed. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderAssumeRoleWithWebIdentity.property.roleArn">roleArn</a></code> | <code>string</code> | Amazon Resource Name (ARN) of an IAM Role to assume prior to making API calls. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderAssumeRoleWithWebIdentity.property.sessionName">sessionName</a></code> | <code>string</code> | An identifier for the assumed role session. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderAssumeRoleWithWebIdentity.property.webIdentityToken">webIdentityToken</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#web_identity_token \| AwsProvider#web_identity_token}. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderAssumeRoleWithWebIdentity.property.webIdentityTokenFile">webIdentityTokenFile</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#web_identity_token_file \| AwsProvider#web_identity_token_file}. |

---

##### `duration`<sup>Optional</sup> <a name="duration" id="@cdktn/provider-aws.provider.AwsProviderAssumeRoleWithWebIdentity.property.duration"></a>

```typescript
public readonly duration: string;
```

- *Type:* string

The duration, between 15 minutes and 12 hours, of the role session.

Valid time units are ns, us (or µs), ms, s, h, or m.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#duration | AwsProvider#duration}

---

##### `policy`<sup>Optional</sup> <a name="policy" id="@cdktn/provider-aws.provider.AwsProviderAssumeRoleWithWebIdentity.property.policy"></a>

```typescript
public readonly policy: string;
```

- *Type:* string

IAM Policy JSON describing further restricting permissions for the IAM Role being assumed.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#policy | AwsProvider#policy}

---

##### `policyArns`<sup>Optional</sup> <a name="policyArns" id="@cdktn/provider-aws.provider.AwsProviderAssumeRoleWithWebIdentity.property.policyArns"></a>

```typescript
public readonly policyArns: string[];
```

- *Type:* string[]

Amazon Resource Names (ARNs) of IAM Policies describing further restricting permissions for the IAM Role being assumed.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#policy_arns | AwsProvider#policy_arns}

---

##### `roleArn`<sup>Optional</sup> <a name="roleArn" id="@cdktn/provider-aws.provider.AwsProviderAssumeRoleWithWebIdentity.property.roleArn"></a>

```typescript
public readonly roleArn: string;
```

- *Type:* string

Amazon Resource Name (ARN) of an IAM Role to assume prior to making API calls.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#role_arn | AwsProvider#role_arn}

---

##### `sessionName`<sup>Optional</sup> <a name="sessionName" id="@cdktn/provider-aws.provider.AwsProviderAssumeRoleWithWebIdentity.property.sessionName"></a>

```typescript
public readonly sessionName: string;
```

- *Type:* string

An identifier for the assumed role session.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#session_name | AwsProvider#session_name}

---

##### `webIdentityToken`<sup>Optional</sup> <a name="webIdentityToken" id="@cdktn/provider-aws.provider.AwsProviderAssumeRoleWithWebIdentity.property.webIdentityToken"></a>

```typescript
public readonly webIdentityToken: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#web_identity_token | AwsProvider#web_identity_token}.

---

##### `webIdentityTokenFile`<sup>Optional</sup> <a name="webIdentityTokenFile" id="@cdktn/provider-aws.provider.AwsProviderAssumeRoleWithWebIdentity.property.webIdentityTokenFile"></a>

```typescript
public readonly webIdentityTokenFile: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#web_identity_token_file | AwsProvider#web_identity_token_file}.

---

### AwsProviderConfig <a name="AwsProviderConfig" id="@cdktn/provider-aws.provider.AwsProviderConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.provider.AwsProviderConfig.Initializer"></a>

```typescript
import { provider } from '@cdktn/provider-aws'

const awsProviderConfig: provider.AwsProviderConfig = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.accessKey">accessKey</a></code> | <code>string</code> | The access key for API operations. You can retrieve this from the 'Security & Credentials' section of the AWS console. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.alias">alias</a></code> | <code>string</code> | Alias name. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.allowedAccountIds">allowedAccountIds</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#allowed_account_ids \| AwsProvider#allowed_account_ids}. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.assumeRole">assumeRole</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-aws.provider.AwsProviderAssumeRole">AwsProviderAssumeRole</a>[]</code> | assume_role block. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.assumeRoleWithWebIdentity">assumeRoleWithWebIdentity</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-aws.provider.AwsProviderAssumeRoleWithWebIdentity">AwsProviderAssumeRoleWithWebIdentity</a>[]</code> | assume_role_with_web_identity block. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.customCaBundle">customCaBundle</a></code> | <code>string</code> | File containing custom root and intermediate certificates. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.defaultTags">defaultTags</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-aws.provider.AwsProviderDefaultTags">AwsProviderDefaultTags</a>[]</code> | default_tags block. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.ec2MetadataServiceEndpoint">ec2MetadataServiceEndpoint</a></code> | <code>string</code> | Address of the EC2 metadata service endpoint to use. Can also be configured using the `AWS_EC2_METADATA_SERVICE_ENDPOINT` environment variable. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.ec2MetadataServiceEndpointMode">ec2MetadataServiceEndpointMode</a></code> | <code>string</code> | Protocol to use with EC2 metadata service endpoint.Valid values are `IPv4` and `IPv6`. Can also be configured using the `AWS_EC2_METADATA_SERVICE_ENDPOINT_MODE` environment variable. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.endpoints">endpoints</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints">AwsProviderEndpoints</a>[]</code> | endpoints block. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.forbiddenAccountIds">forbiddenAccountIds</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#forbidden_account_ids \| AwsProvider#forbidden_account_ids}. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.httpProxy">httpProxy</a></code> | <code>string</code> | URL of a proxy to use for HTTP requests when accessing the AWS API. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.httpsProxy">httpsProxy</a></code> | <code>string</code> | URL of a proxy to use for HTTPS requests when accessing the AWS API. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.ignoreTags">ignoreTags</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-aws.provider.AwsProviderIgnoreTags">AwsProviderIgnoreTags</a>[]</code> | ignore_tags block. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.insecure">insecure</a></code> | <code>boolean \| cdktn.IResolvable</code> | Explicitly allow the provider to perform "insecure" SSL requests. If omitted, default value is `false`. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.maxRetries">maxRetries</a></code> | <code>number</code> | The maximum number of times an AWS API request is being executed. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.noProxy">noProxy</a></code> | <code>string</code> | Comma-separated list of hosts that should not use HTTP or HTTPS proxies. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.profile">profile</a></code> | <code>string</code> | The profile for API operations. If not set, the default profile created with `aws configure` will be used. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.region">region</a></code> | <code>string</code> | The region where AWS operations will take place. Examples are us-east-1, us-west-2, etc. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.retryMode">retryMode</a></code> | <code>string</code> | Specifies how retries are attempted. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.s3UsEast1RegionalEndpoint">s3UsEast1RegionalEndpoint</a></code> | <code>string</code> | Specifies whether S3 API calls in the `us-east-1` region use the legacy global endpoint or a regional endpoint. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.s3UsePathStyle">s3UsePathStyle</a></code> | <code>boolean \| cdktn.IResolvable</code> | Set this to true to enable the request to use path-style addressing, i.e., https://s3.amazonaws.com/BUCKET/KEY. By default, the S3 client will use virtual hosted bucket addressing when possible (https://BUCKET.s3.amazonaws.com/KEY). Specific to the Amazon S3 service. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.secretKey">secretKey</a></code> | <code>string</code> | The secret key for API operations. You can retrieve this from the 'Security & Credentials' section of the AWS console. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.sharedConfigFiles">sharedConfigFiles</a></code> | <code>string[]</code> | List of paths to shared config files. If not set, defaults to [~/.aws/config]. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.sharedCredentialsFiles">sharedCredentialsFiles</a></code> | <code>string[]</code> | List of paths to shared credentials files. If not set, defaults to [~/.aws/credentials]. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.skipCredentialsValidation">skipCredentialsValidation</a></code> | <code>boolean \| cdktn.IResolvable</code> | Skip the credentials validation via STS API. Used for AWS API implementations that do not have STS available/implemented. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.skipMetadataApiCheck">skipMetadataApiCheck</a></code> | <code>string</code> | Skip the AWS Metadata API check. Used for AWS API implementations that do not have a metadata api endpoint. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.skipRegionValidation">skipRegionValidation</a></code> | <code>boolean \| cdktn.IResolvable</code> | Skip static validation of region name. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.skipRequestingAccountId">skipRequestingAccountId</a></code> | <code>boolean \| cdktn.IResolvable</code> | Skip requesting the account ID. Used for AWS API implementations that do not have IAM/STS API and/or metadata API. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.stsRegion">stsRegion</a></code> | <code>string</code> | The region where AWS STS operations will take place. Examples are us-east-1 and us-west-2. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.tagPolicyCompliance">tagPolicyCompliance</a></code> | <code>string</code> | The severity with which to enforce organizational tagging policies on resources managed by this provider instance. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.token">token</a></code> | <code>string</code> | session token. A session token is only required if you are using temporary security credentials. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.tokenBucketRateLimiterCapacity">tokenBucketRateLimiterCapacity</a></code> | <code>number</code> | The capacity of the AWS SDK's token bucket rate limiter. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.useDualstackEndpoint">useDualstackEndpoint</a></code> | <code>boolean \| cdktn.IResolvable</code> | Resolve an endpoint with DualStack capability. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.useFipsEndpoint">useFipsEndpoint</a></code> | <code>boolean \| cdktn.IResolvable</code> | Resolve an endpoint with FIPS capability. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.userAgent">userAgent</a></code> | <code>string[]</code> | Product details to append to the User-Agent string sent in all AWS API calls. |

---

##### `accessKey`<sup>Optional</sup> <a name="accessKey" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.accessKey"></a>

```typescript
public readonly accessKey: string;
```

- *Type:* string

The access key for API operations. You can retrieve this from the 'Security & Credentials' section of the AWS console.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#access_key | AwsProvider#access_key}

---

##### `alias`<sup>Optional</sup> <a name="alias" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.alias"></a>

```typescript
public readonly alias: string;
```

- *Type:* string

Alias name.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#alias | AwsProvider#alias}

---

##### `allowedAccountIds`<sup>Optional</sup> <a name="allowedAccountIds" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.allowedAccountIds"></a>

```typescript
public readonly allowedAccountIds: string[];
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#allowed_account_ids | AwsProvider#allowed_account_ids}.

---

##### `assumeRole`<sup>Optional</sup> <a name="assumeRole" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.assumeRole"></a>

```typescript
public readonly assumeRole: IResolvable | AwsProviderAssumeRole[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-aws.provider.AwsProviderAssumeRole">AwsProviderAssumeRole</a>[]

assume_role block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#assume_role | AwsProvider#assume_role}

---

##### `assumeRoleWithWebIdentity`<sup>Optional</sup> <a name="assumeRoleWithWebIdentity" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.assumeRoleWithWebIdentity"></a>

```typescript
public readonly assumeRoleWithWebIdentity: IResolvable | AwsProviderAssumeRoleWithWebIdentity[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-aws.provider.AwsProviderAssumeRoleWithWebIdentity">AwsProviderAssumeRoleWithWebIdentity</a>[]

assume_role_with_web_identity block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#assume_role_with_web_identity | AwsProvider#assume_role_with_web_identity}

---

##### `customCaBundle`<sup>Optional</sup> <a name="customCaBundle" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.customCaBundle"></a>

```typescript
public readonly customCaBundle: string;
```

- *Type:* string

File containing custom root and intermediate certificates.

Can also be configured using the `AWS_CA_BUNDLE` environment variable. (Setting `ca_bundle` in the shared config file is not supported.)

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#custom_ca_bundle | AwsProvider#custom_ca_bundle}

---

##### `defaultTags`<sup>Optional</sup> <a name="defaultTags" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.defaultTags"></a>

```typescript
public readonly defaultTags: IResolvable | AwsProviderDefaultTags[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-aws.provider.AwsProviderDefaultTags">AwsProviderDefaultTags</a>[]

default_tags block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#default_tags | AwsProvider#default_tags}

---

##### `ec2MetadataServiceEndpoint`<sup>Optional</sup> <a name="ec2MetadataServiceEndpoint" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.ec2MetadataServiceEndpoint"></a>

```typescript
public readonly ec2MetadataServiceEndpoint: string;
```

- *Type:* string

Address of the EC2 metadata service endpoint to use. Can also be configured using the `AWS_EC2_METADATA_SERVICE_ENDPOINT` environment variable.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#ec2_metadata_service_endpoint | AwsProvider#ec2_metadata_service_endpoint}

---

##### `ec2MetadataServiceEndpointMode`<sup>Optional</sup> <a name="ec2MetadataServiceEndpointMode" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.ec2MetadataServiceEndpointMode"></a>

```typescript
public readonly ec2MetadataServiceEndpointMode: string;
```

- *Type:* string

Protocol to use with EC2 metadata service endpoint.Valid values are `IPv4` and `IPv6`. Can also be configured using the `AWS_EC2_METADATA_SERVICE_ENDPOINT_MODE` environment variable.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#ec2_metadata_service_endpoint_mode | AwsProvider#ec2_metadata_service_endpoint_mode}

---

##### `endpoints`<sup>Optional</sup> <a name="endpoints" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.endpoints"></a>

```typescript
public readonly endpoints: IResolvable | AwsProviderEndpoints[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints">AwsProviderEndpoints</a>[]

endpoints block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#endpoints | AwsProvider#endpoints}

---

##### `forbiddenAccountIds`<sup>Optional</sup> <a name="forbiddenAccountIds" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.forbiddenAccountIds"></a>

```typescript
public readonly forbiddenAccountIds: string[];
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#forbidden_account_ids | AwsProvider#forbidden_account_ids}.

---

##### `httpProxy`<sup>Optional</sup> <a name="httpProxy" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.httpProxy"></a>

```typescript
public readonly httpProxy: string;
```

- *Type:* string

URL of a proxy to use for HTTP requests when accessing the AWS API.

Can also be set using the `HTTP_PROXY` or `http_proxy` environment variables.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#http_proxy | AwsProvider#http_proxy}

---

##### `httpsProxy`<sup>Optional</sup> <a name="httpsProxy" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.httpsProxy"></a>

```typescript
public readonly httpsProxy: string;
```

- *Type:* string

URL of a proxy to use for HTTPS requests when accessing the AWS API.

Can also be set using the `HTTPS_PROXY` or `https_proxy` environment variables.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#https_proxy | AwsProvider#https_proxy}

---

##### `ignoreTags`<sup>Optional</sup> <a name="ignoreTags" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.ignoreTags"></a>

```typescript
public readonly ignoreTags: IResolvable | AwsProviderIgnoreTags[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-aws.provider.AwsProviderIgnoreTags">AwsProviderIgnoreTags</a>[]

ignore_tags block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#ignore_tags | AwsProvider#ignore_tags}

---

##### `insecure`<sup>Optional</sup> <a name="insecure" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.insecure"></a>

```typescript
public readonly insecure: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

Explicitly allow the provider to perform "insecure" SSL requests. If omitted, default value is `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#insecure | AwsProvider#insecure}

---

##### `maxRetries`<sup>Optional</sup> <a name="maxRetries" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.maxRetries"></a>

```typescript
public readonly maxRetries: number;
```

- *Type:* number

The maximum number of times an AWS API request is being executed.

If the API request still fails, an error is
thrown.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#max_retries | AwsProvider#max_retries}

---

##### `noProxy`<sup>Optional</sup> <a name="noProxy" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.noProxy"></a>

```typescript
public readonly noProxy: string;
```

- *Type:* string

Comma-separated list of hosts that should not use HTTP or HTTPS proxies.

Can also be set using the `NO_PROXY` or `no_proxy` environment variables.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#no_proxy | AwsProvider#no_proxy}

---

##### `profile`<sup>Optional</sup> <a name="profile" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.profile"></a>

```typescript
public readonly profile: string;
```

- *Type:* string

The profile for API operations. If not set, the default profile created with `aws configure` will be used.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#profile | AwsProvider#profile}

---

##### `region`<sup>Optional</sup> <a name="region" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.region"></a>

```typescript
public readonly region: string;
```

- *Type:* string

The region where AWS operations will take place. Examples are us-east-1, us-west-2, etc.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#region | AwsProvider#region}

---

##### `retryMode`<sup>Optional</sup> <a name="retryMode" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.retryMode"></a>

```typescript
public readonly retryMode: string;
```

- *Type:* string

Specifies how retries are attempted.

Valid values are `standard` and `adaptive`. Can also be configured using the `AWS_RETRY_MODE` environment variable.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#retry_mode | AwsProvider#retry_mode}

---

##### `s3UsEast1RegionalEndpoint`<sup>Optional</sup> <a name="s3UsEast1RegionalEndpoint" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.s3UsEast1RegionalEndpoint"></a>

```typescript
public readonly s3UsEast1RegionalEndpoint: string;
```

- *Type:* string

Specifies whether S3 API calls in the `us-east-1` region use the legacy global endpoint or a regional endpoint.

Valid values are `legacy` or `regional`. Can also be configured using the `AWS_S3_US_EAST_1_REGIONAL_ENDPOINT` environment variable or the `s3_us_east_1_regional_endpoint` shared config file parameter

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#s3_us_east_1_regional_endpoint | AwsProvider#s3_us_east_1_regional_endpoint}

---

##### `s3UsePathStyle`<sup>Optional</sup> <a name="s3UsePathStyle" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.s3UsePathStyle"></a>

```typescript
public readonly s3UsePathStyle: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

Set this to true to enable the request to use path-style addressing, i.e., https://s3.amazonaws.com/BUCKET/KEY. By default, the S3 client will use virtual hosted bucket addressing when possible (https://BUCKET.s3.amazonaws.com/KEY). Specific to the Amazon S3 service.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#s3_use_path_style | AwsProvider#s3_use_path_style}

---

##### `secretKey`<sup>Optional</sup> <a name="secretKey" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.secretKey"></a>

```typescript
public readonly secretKey: string;
```

- *Type:* string

The secret key for API operations. You can retrieve this from the 'Security & Credentials' section of the AWS console.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#secret_key | AwsProvider#secret_key}

---

##### `sharedConfigFiles`<sup>Optional</sup> <a name="sharedConfigFiles" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.sharedConfigFiles"></a>

```typescript
public readonly sharedConfigFiles: string[];
```

- *Type:* string[]

List of paths to shared config files. If not set, defaults to [~/.aws/config].

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#shared_config_files | AwsProvider#shared_config_files}

---

##### `sharedCredentialsFiles`<sup>Optional</sup> <a name="sharedCredentialsFiles" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.sharedCredentialsFiles"></a>

```typescript
public readonly sharedCredentialsFiles: string[];
```

- *Type:* string[]

List of paths to shared credentials files. If not set, defaults to [~/.aws/credentials].

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#shared_credentials_files | AwsProvider#shared_credentials_files}

---

##### `skipCredentialsValidation`<sup>Optional</sup> <a name="skipCredentialsValidation" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.skipCredentialsValidation"></a>

```typescript
public readonly skipCredentialsValidation: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

Skip the credentials validation via STS API. Used for AWS API implementations that do not have STS available/implemented.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#skip_credentials_validation | AwsProvider#skip_credentials_validation}

---

##### `skipMetadataApiCheck`<sup>Optional</sup> <a name="skipMetadataApiCheck" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.skipMetadataApiCheck"></a>

```typescript
public readonly skipMetadataApiCheck: string;
```

- *Type:* string

Skip the AWS Metadata API check. Used for AWS API implementations that do not have a metadata api endpoint.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#skip_metadata_api_check | AwsProvider#skip_metadata_api_check}

---

##### `skipRegionValidation`<sup>Optional</sup> <a name="skipRegionValidation" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.skipRegionValidation"></a>

```typescript
public readonly skipRegionValidation: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

Skip static validation of region name.

Used by users of alternative AWS-like APIs or users w/ access to regions that are not public (yet).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#skip_region_validation | AwsProvider#skip_region_validation}

---

##### `skipRequestingAccountId`<sup>Optional</sup> <a name="skipRequestingAccountId" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.skipRequestingAccountId"></a>

```typescript
public readonly skipRequestingAccountId: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

Skip requesting the account ID. Used for AWS API implementations that do not have IAM/STS API and/or metadata API.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#skip_requesting_account_id | AwsProvider#skip_requesting_account_id}

---

##### `stsRegion`<sup>Optional</sup> <a name="stsRegion" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.stsRegion"></a>

```typescript
public readonly stsRegion: string;
```

- *Type:* string

The region where AWS STS operations will take place. Examples are us-east-1 and us-west-2.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#sts_region | AwsProvider#sts_region}

---

##### `tagPolicyCompliance`<sup>Optional</sup> <a name="tagPolicyCompliance" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.tagPolicyCompliance"></a>

```typescript
public readonly tagPolicyCompliance: string;
```

- *Type:* string

The severity with which to enforce organizational tagging policies on resources managed by this provider instance.

At this time this only includes compliance with required tag keys by resource type. Valid values are "error", "warning", and "disabled". When unset or "disabled", tag policy compliance will not be enforced by the provider. Can also be configured with the TF_AWS_TAG_POLICY_COMPLIANCE environment variable.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#tag_policy_compliance | AwsProvider#tag_policy_compliance}

---

##### `token`<sup>Optional</sup> <a name="token" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.token"></a>

```typescript
public readonly token: string;
```

- *Type:* string

session token. A session token is only required if you are using temporary security credentials.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#token | AwsProvider#token}

---

##### `tokenBucketRateLimiterCapacity`<sup>Optional</sup> <a name="tokenBucketRateLimiterCapacity" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.tokenBucketRateLimiterCapacity"></a>

```typescript
public readonly tokenBucketRateLimiterCapacity: number;
```

- *Type:* number

The capacity of the AWS SDK's token bucket rate limiter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#token_bucket_rate_limiter_capacity | AwsProvider#token_bucket_rate_limiter_capacity}

---

##### `useDualstackEndpoint`<sup>Optional</sup> <a name="useDualstackEndpoint" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.useDualstackEndpoint"></a>

```typescript
public readonly useDualstackEndpoint: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

Resolve an endpoint with DualStack capability.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#use_dualstack_endpoint | AwsProvider#use_dualstack_endpoint}

---

##### `useFipsEndpoint`<sup>Optional</sup> <a name="useFipsEndpoint" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.useFipsEndpoint"></a>

```typescript
public readonly useFipsEndpoint: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

Resolve an endpoint with FIPS capability.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#use_fips_endpoint | AwsProvider#use_fips_endpoint}

---

##### `userAgent`<sup>Optional</sup> <a name="userAgent" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.userAgent"></a>

```typescript
public readonly userAgent: string[];
```

- *Type:* string[]

Product details to append to the User-Agent string sent in all AWS API calls.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#user_agent | AwsProvider#user_agent}

---

### AwsProviderDefaultTags <a name="AwsProviderDefaultTags" id="@cdktn/provider-aws.provider.AwsProviderDefaultTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.provider.AwsProviderDefaultTags.Initializer"></a>

```typescript
import { provider } from '@cdktn/provider-aws'

const awsProviderDefaultTags: provider.AwsProviderDefaultTags = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderDefaultTags.property.tags">tags</a></code> | <code>{[ key: string ]: string}</code> | Resource tags to default across all resources. Can also be configured with environment variables like `TF_AWS_DEFAULT_TAGS_<tag_name>`. |

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-aws.provider.AwsProviderDefaultTags.property.tags"></a>

```typescript
public readonly tags: {[ key: string ]: string};
```

- *Type:* {[ key: string ]: string}

Resource tags to default across all resources. Can also be configured with environment variables like `TF_AWS_DEFAULT_TAGS_<tag_name>`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#tags | AwsProvider#tags}

---

### AwsProviderEndpoints <a name="AwsProviderEndpoints" id="@cdktn/provider-aws.provider.AwsProviderEndpoints"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.Initializer"></a>

```typescript
import { provider } from '@cdktn/provider-aws'

const awsProviderEndpoints: provider.AwsProviderEndpoints = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.accessanalyzer">accessanalyzer</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.account">account</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.accountaccess">accountaccess</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.acm">acm</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.acmpca">acmpca</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.agentregistry">agentregistry</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.amg">amg</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.amp">amp</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.amplify">amplify</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.apigateway">apigateway</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.apigatewayv2">apigatewayv2</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.appautoscaling">appautoscaling</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.appconfig">appconfig</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.appfabric">appfabric</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.appflow">appflow</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.appintegrations">appintegrations</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.appintegrationsservice">appintegrationsservice</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.applicationautoscaling">applicationautoscaling</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.applicationinsights">applicationinsights</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.applicationsignals">applicationsignals</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.appmesh">appmesh</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.appregistry">appregistry</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.apprunner">apprunner</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.appstream">appstream</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.appsync">appsync</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.arcregionswitch">arcregionswitch</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.arczonalshift">arczonalshift</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.athena">athena</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.auditmanager">auditmanager</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.autoscaling">autoscaling</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.autoscalingplans">autoscalingplans</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.backup">backup</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.batch">batch</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.bcmdataexports">bcmdataexports</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.beanstalk">beanstalk</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.bedrock">bedrock</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.bedrockagent">bedrockagent</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.bedrockagentcore">bedrockagentcore</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.bedrockdataautomation">bedrockdataautomation</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.bedrockruntime">bedrockruntime</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.billing">billing</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.budgets">budgets</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ce">ce</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.chatbot">chatbot</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.chime">chime</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.chimesdkmediapipelines">chimesdkmediapipelines</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.chimesdkvoice">chimesdkvoice</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cleanrooms">cleanrooms</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloud9">cloud9</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudcontrol">cloudcontrol</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudcontrolapi">cloudcontrolapi</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudformation">cloudformation</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudfront">cloudfront</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudfrontkeyvaluestore">cloudfrontkeyvaluestore</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudhsm">cloudhsm</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudhsmv2">cloudhsmv2</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudsearch">cloudsearch</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudtrail">cloudtrail</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudwatch">cloudwatch</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudwatchevents">cloudwatchevents</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudwatchevidently">cloudwatchevidently</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudwatchlog">cloudwatchlog</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudwatchlogs">cloudwatchlogs</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudwatchobservabilityaccessmanager">cloudwatchobservabilityaccessmanager</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudwatchomni">cloudwatchomni</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudwatchrum">cloudwatchrum</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.codeartifact">codeartifact</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.codebuild">codebuild</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.codecatalyst">codecatalyst</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.codecommit">codecommit</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.codeconnections">codeconnections</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.codedeploy">codedeploy</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.codeguruprofiler">codeguruprofiler</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.codegurureviewer">codegurureviewer</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.codepipeline">codepipeline</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.codestarconnections">codestarconnections</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.codestarnotifications">codestarnotifications</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cognitoidentity">cognitoidentity</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cognitoidentityprovider">cognitoidentityprovider</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cognitoidp">cognitoidp</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.comprehend">comprehend</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.computeoptimizer">computeoptimizer</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.config">config</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.configservice">configservice</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.connect">connect</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.connectcases">connectcases</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.continuum">continuum</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.controltower">controltower</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.costandusagereportservice">costandusagereportservice</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.costexplorer">costexplorer</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.costoptimizationhub">costoptimizationhub</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cur">cur</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.customerprofiles">customerprofiles</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.databasemigration">databasemigration</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.databasemigrationservice">databasemigrationservice</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.databrew">databrew</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.dataexchange">dataexchange</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.datapipeline">datapipeline</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.datasync">datasync</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.datazone">datazone</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.dax">dax</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.deploy">deploy</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.detective">detective</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.devicefarm">devicefarm</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.devopsagent">devopsagent</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.devopsguru">devopsguru</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.directconnect">directconnect</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.directoryservice">directoryservice</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.directoryservicedata">directoryservicedata</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.dlm">dlm</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.dms">dms</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.docdb">docdb</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.docdbelastic">docdbelastic</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.drs">drs</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ds">ds</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.dsql">dsql</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.dynamodb">dynamodb</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ec2">ec2</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ecr">ecr</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ecrpublic">ecrpublic</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ecs">ecs</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.efs">efs</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.eks">eks</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.elasticache">elasticache</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.elasticbeanstalk">elasticbeanstalk</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.elasticloadbalancing">elasticloadbalancing</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.elasticloadbalancingv2">elasticloadbalancingv2</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.elasticsearch">elasticsearch</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.elasticsearchservice">elasticsearchservice</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.elastictranscoder">elastictranscoder</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.elb">elb</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.elbv2">elbv2</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.emr">emr</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.emrcontainers">emrcontainers</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.emrserverless">emrserverless</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.es">es</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.eventbridge">eventbridge</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.eventbridgev2">eventbridgev2</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.events">events</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.evidently">evidently</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.evs">evs</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.finspace">finspace</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.firehose">firehose</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.fis">fis</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.fms">fms</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.fsx">fsx</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.gamelift">gamelift</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.glacier">glacier</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.globalaccelerator">globalaccelerator</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.glue">glue</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.gluedatabrew">gluedatabrew</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.grafana">grafana</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.greengrass">greengrass</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.groundstation">groundstation</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.guardduty">guardduty</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.healthlake">healthlake</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.iam">iam</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.identitystore">identitystore</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.imagebuilder">imagebuilder</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.inspector">inspector</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.inspector2">inspector2</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.inspectorv2">inspectorv2</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.interconnect">interconnect</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.internetmonitor">internetmonitor</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.invoicing">invoicing</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.iot">iot</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ivs">ivs</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ivschat">ivschat</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.kafka">kafka</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.kafkaconnect">kafkaconnect</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.kendra">kendra</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.keyspaces">keyspaces</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.kinesis">kinesis</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.kinesisanalytics">kinesisanalytics</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.kinesisanalyticsv2">kinesisanalyticsv2</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.kinesisvideo">kinesisvideo</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.kms">kms</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.lakeformation">lakeformation</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.lambda">lambda</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.lambdacore">lambdacore</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.lambdamicrovms">lambdamicrovms</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.lambdaweb">lambdaweb</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.launchwizard">launchwizard</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.lex">lex</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.lexmodelbuilding">lexmodelbuilding</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.lexmodelbuildingservice">lexmodelbuildingservice</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.lexmodels">lexmodels</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.lexmodelsv2">lexmodelsv2</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.lexv2Models">lexv2Models</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.licensemanager">licensemanager</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.lightsail">lightsail</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.location">location</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.locationservice">locationservice</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.logs">logs</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.m2">m2</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.macie2">macie2</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.mailmanager">mailmanager</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.managedgrafana">managedgrafana</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.mediaconnect">mediaconnect</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.mediaconvert">mediaconvert</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.medialive">medialive</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.mediapackage">mediapackage</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.mediapackagev2">mediapackagev2</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.mediapackagevod">mediapackagevod</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.mediastore">mediastore</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.memorydb">memorydb</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.mgn">mgn</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.mpa">mpa</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.mq">mq</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.msk">msk</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.mwaa">mwaa</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.mwaaserverless">mwaaserverless</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.neptune">neptune</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.neptunegraph">neptunegraph</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.networkfirewall">networkfirewall</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.networkflowmonitor">networkflowmonitor</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.networkmanager">networkmanager</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.networkmonitor">networkmonitor</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.networksecuritymanager">networksecuritymanager</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.notifications">notifications</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.notificationscontacts">notificationscontacts</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.oam">oam</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.observabilityadmin">observabilityadmin</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.odb">odb</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.opensearch">opensearch</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.opensearchingestion">opensearchingestion</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.opensearchserverless">opensearchserverless</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.opensearchservice">opensearchservice</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.organizations">organizations</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.osis">osis</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.outposts">outposts</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.paymentcryptography">paymentcryptography</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.pcaconnectorad">pcaconnectorad</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.pcs">pcs</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.pinpoint">pinpoint</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.pinpointsmsvoicev2">pinpointsmsvoicev2</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.pipes">pipes</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.polly">polly</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.pricing">pricing</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.pricingplanmanager">pricingplanmanager</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.prometheus">prometheus</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.prometheusservice">prometheusservice</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.qbusiness">qbusiness</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.qldb">qldb</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.quicksight">quicksight</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ram">ram</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.rbin">rbin</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.rds">rds</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.rdsdata">rdsdata</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.rdsdataservice">rdsdataservice</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.recyclebin">recyclebin</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.redshift">redshift</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.redshiftdata">redshiftdata</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.redshiftdataapiservice">redshiftdataapiservice</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.redshiftserverless">redshiftserverless</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.rekognition">rekognition</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.resiliencehub">resiliencehub</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.resiliencehubv2">resiliencehubv2</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.resourceexplorer2">resourceexplorer2</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.resourcegroups">resourcegroups</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.resourcegroupstagging">resourcegroupstagging</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.resourcegroupstaggingapi">resourcegroupstaggingapi</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.rolesanywhere">rolesanywhere</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.route53">route53</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.route53Domains">route53Domains</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.route53Profiles">route53Profiles</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.route53Recoverycontrolconfig">route53Recoverycontrolconfig</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.route53Recoveryreadiness">route53Recoveryreadiness</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.route53Resolver">route53Resolver</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.rum">rum</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.s3">s3</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.s3Api">s3Api</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.s3Control">s3Control</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.s3Files">s3Files</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.s3Outposts">s3Outposts</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.s3Tables">s3Tables</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.s3Vectors">s3Vectors</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.sagemaker">sagemaker</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.savingsplans">savingsplans</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.scheduler">scheduler</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.schemas">schemas</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.secretsmanager">secretsmanager</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.securityhub">securityhub</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.securityir">securityir</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.securitylake">securitylake</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.serverlessapplicationrepository">serverlessapplicationrepository</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.serverlessapprepo">serverlessapprepo</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.serverlessrepo">serverlessrepo</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.servicecatalog">servicecatalog</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.servicecatalogappregistry">servicecatalogappregistry</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.servicediscovery">servicediscovery</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.servicequotas">servicequotas</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ses">ses</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.sesv2">sesv2</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.sfn">sfn</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.shield">shield</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.signer">signer</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.sns">sns</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.sqs">sqs</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ssm">ssm</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ssmcontacts">ssmcontacts</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ssmincidents">ssmincidents</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ssmquicksetup">ssmquicksetup</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ssmsap">ssmsap</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.sso">sso</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ssoadmin">ssoadmin</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.stepfunctions">stepfunctions</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.storagegateway">storagegateway</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.sts">sts</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.swf">swf</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.synthetics">synthetics</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.taxsettings">taxsettings</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.timestreaminfluxdb">timestreaminfluxdb</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.timestreamquery">timestreamquery</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.timestreamwrite">timestreamwrite</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.transcribe">transcribe</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.transcribeservice">transcribeservice</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.transfer">transfer</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.uxc">uxc</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.verifiedpermissions">verifiedpermissions</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.vpclattice">vpclattice</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.waf">waf</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.wafregional">wafregional</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.wafv2">wafv2</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.wellarchitected">wellarchitected</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.workmail">workmail</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.workspaces">workspaces</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.workspacesweb">workspacesweb</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.xray">xray</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |

---

##### `accessanalyzer`<sup>Optional</sup> <a name="accessanalyzer" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.accessanalyzer"></a>

```typescript
public readonly accessanalyzer: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#accessanalyzer | AwsProvider#accessanalyzer}

---

##### `account`<sup>Optional</sup> <a name="account" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#account | AwsProvider#account}

---

##### `accountaccess`<sup>Optional</sup> <a name="accountaccess" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.accountaccess"></a>

```typescript
public readonly accountaccess: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#accountaccess | AwsProvider#accountaccess}

---

##### `acm`<sup>Optional</sup> <a name="acm" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.acm"></a>

```typescript
public readonly acm: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#acm | AwsProvider#acm}

---

##### `acmpca`<sup>Optional</sup> <a name="acmpca" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.acmpca"></a>

```typescript
public readonly acmpca: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#acmpca | AwsProvider#acmpca}

---

##### `agentregistry`<sup>Optional</sup> <a name="agentregistry" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.agentregistry"></a>

```typescript
public readonly agentregistry: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#agentregistry | AwsProvider#agentregistry}

---

##### `amg`<sup>Optional</sup> <a name="amg" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.amg"></a>

```typescript
public readonly amg: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#amg | AwsProvider#amg}

---

##### `amp`<sup>Optional</sup> <a name="amp" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.amp"></a>

```typescript
public readonly amp: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#amp | AwsProvider#amp}

---

##### `amplify`<sup>Optional</sup> <a name="amplify" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.amplify"></a>

```typescript
public readonly amplify: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#amplify | AwsProvider#amplify}

---

##### `apigateway`<sup>Optional</sup> <a name="apigateway" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.apigateway"></a>

```typescript
public readonly apigateway: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#apigateway | AwsProvider#apigateway}

---

##### `apigatewayv2`<sup>Optional</sup> <a name="apigatewayv2" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.apigatewayv2"></a>

```typescript
public readonly apigatewayv2: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#apigatewayv2 | AwsProvider#apigatewayv2}

---

##### `appautoscaling`<sup>Optional</sup> <a name="appautoscaling" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.appautoscaling"></a>

```typescript
public readonly appautoscaling: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#appautoscaling | AwsProvider#appautoscaling}

---

##### `appconfig`<sup>Optional</sup> <a name="appconfig" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.appconfig"></a>

```typescript
public readonly appconfig: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#appconfig | AwsProvider#appconfig}

---

##### `appfabric`<sup>Optional</sup> <a name="appfabric" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.appfabric"></a>

```typescript
public readonly appfabric: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#appfabric | AwsProvider#appfabric}

---

##### `appflow`<sup>Optional</sup> <a name="appflow" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.appflow"></a>

```typescript
public readonly appflow: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#appflow | AwsProvider#appflow}

---

##### `appintegrations`<sup>Optional</sup> <a name="appintegrations" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.appintegrations"></a>

```typescript
public readonly appintegrations: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#appintegrations | AwsProvider#appintegrations}

---

##### `appintegrationsservice`<sup>Optional</sup> <a name="appintegrationsservice" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.appintegrationsservice"></a>

```typescript
public readonly appintegrationsservice: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#appintegrationsservice | AwsProvider#appintegrationsservice}

---

##### `applicationautoscaling`<sup>Optional</sup> <a name="applicationautoscaling" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.applicationautoscaling"></a>

```typescript
public readonly applicationautoscaling: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#applicationautoscaling | AwsProvider#applicationautoscaling}

---

##### `applicationinsights`<sup>Optional</sup> <a name="applicationinsights" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.applicationinsights"></a>

```typescript
public readonly applicationinsights: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#applicationinsights | AwsProvider#applicationinsights}

---

##### `applicationsignals`<sup>Optional</sup> <a name="applicationsignals" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.applicationsignals"></a>

```typescript
public readonly applicationsignals: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#applicationsignals | AwsProvider#applicationsignals}

---

##### `appmesh`<sup>Optional</sup> <a name="appmesh" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.appmesh"></a>

```typescript
public readonly appmesh: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#appmesh | AwsProvider#appmesh}

---

##### `appregistry`<sup>Optional</sup> <a name="appregistry" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.appregistry"></a>

```typescript
public readonly appregistry: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#appregistry | AwsProvider#appregistry}

---

##### `apprunner`<sup>Optional</sup> <a name="apprunner" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.apprunner"></a>

```typescript
public readonly apprunner: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#apprunner | AwsProvider#apprunner}

---

##### `appstream`<sup>Optional</sup> <a name="appstream" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.appstream"></a>

```typescript
public readonly appstream: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#appstream | AwsProvider#appstream}

---

##### `appsync`<sup>Optional</sup> <a name="appsync" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.appsync"></a>

```typescript
public readonly appsync: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#appsync | AwsProvider#appsync}

---

##### `arcregionswitch`<sup>Optional</sup> <a name="arcregionswitch" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.arcregionswitch"></a>

```typescript
public readonly arcregionswitch: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#arcregionswitch | AwsProvider#arcregionswitch}

---

##### `arczonalshift`<sup>Optional</sup> <a name="arczonalshift" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.arczonalshift"></a>

```typescript
public readonly arczonalshift: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#arczonalshift | AwsProvider#arczonalshift}

---

##### `athena`<sup>Optional</sup> <a name="athena" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.athena"></a>

```typescript
public readonly athena: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#athena | AwsProvider#athena}

---

##### `auditmanager`<sup>Optional</sup> <a name="auditmanager" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.auditmanager"></a>

```typescript
public readonly auditmanager: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#auditmanager | AwsProvider#auditmanager}

---

##### `autoscaling`<sup>Optional</sup> <a name="autoscaling" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.autoscaling"></a>

```typescript
public readonly autoscaling: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#autoscaling | AwsProvider#autoscaling}

---

##### `autoscalingplans`<sup>Optional</sup> <a name="autoscalingplans" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.autoscalingplans"></a>

```typescript
public readonly autoscalingplans: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#autoscalingplans | AwsProvider#autoscalingplans}

---

##### `backup`<sup>Optional</sup> <a name="backup" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.backup"></a>

```typescript
public readonly backup: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#backup | AwsProvider#backup}

---

##### `batch`<sup>Optional</sup> <a name="batch" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.batch"></a>

```typescript
public readonly batch: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#batch | AwsProvider#batch}

---

##### `bcmdataexports`<sup>Optional</sup> <a name="bcmdataexports" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.bcmdataexports"></a>

```typescript
public readonly bcmdataexports: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#bcmdataexports | AwsProvider#bcmdataexports}

---

##### `beanstalk`<sup>Optional</sup> <a name="beanstalk" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.beanstalk"></a>

```typescript
public readonly beanstalk: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#beanstalk | AwsProvider#beanstalk}

---

##### `bedrock`<sup>Optional</sup> <a name="bedrock" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.bedrock"></a>

```typescript
public readonly bedrock: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#bedrock | AwsProvider#bedrock}

---

##### `bedrockagent`<sup>Optional</sup> <a name="bedrockagent" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.bedrockagent"></a>

```typescript
public readonly bedrockagent: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#bedrockagent | AwsProvider#bedrockagent}

---

##### `bedrockagentcore`<sup>Optional</sup> <a name="bedrockagentcore" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.bedrockagentcore"></a>

```typescript
public readonly bedrockagentcore: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#bedrockagentcore | AwsProvider#bedrockagentcore}

---

##### `bedrockdataautomation`<sup>Optional</sup> <a name="bedrockdataautomation" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.bedrockdataautomation"></a>

```typescript
public readonly bedrockdataautomation: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#bedrockdataautomation | AwsProvider#bedrockdataautomation}

---

##### `bedrockruntime`<sup>Optional</sup> <a name="bedrockruntime" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.bedrockruntime"></a>

```typescript
public readonly bedrockruntime: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#bedrockruntime | AwsProvider#bedrockruntime}

---

##### `billing`<sup>Optional</sup> <a name="billing" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.billing"></a>

```typescript
public readonly billing: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#billing | AwsProvider#billing}

---

##### `budgets`<sup>Optional</sup> <a name="budgets" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.budgets"></a>

```typescript
public readonly budgets: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#budgets | AwsProvider#budgets}

---

##### `ce`<sup>Optional</sup> <a name="ce" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ce"></a>

```typescript
public readonly ce: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#ce | AwsProvider#ce}

---

##### `chatbot`<sup>Optional</sup> <a name="chatbot" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.chatbot"></a>

```typescript
public readonly chatbot: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#chatbot | AwsProvider#chatbot}

---

##### `chime`<sup>Optional</sup> <a name="chime" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.chime"></a>

```typescript
public readonly chime: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#chime | AwsProvider#chime}

---

##### `chimesdkmediapipelines`<sup>Optional</sup> <a name="chimesdkmediapipelines" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.chimesdkmediapipelines"></a>

```typescript
public readonly chimesdkmediapipelines: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#chimesdkmediapipelines | AwsProvider#chimesdkmediapipelines}

---

##### `chimesdkvoice`<sup>Optional</sup> <a name="chimesdkvoice" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.chimesdkvoice"></a>

```typescript
public readonly chimesdkvoice: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#chimesdkvoice | AwsProvider#chimesdkvoice}

---

##### `cleanrooms`<sup>Optional</sup> <a name="cleanrooms" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cleanrooms"></a>

```typescript
public readonly cleanrooms: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#cleanrooms | AwsProvider#cleanrooms}

---

##### `cloud9`<sup>Optional</sup> <a name="cloud9" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloud9"></a>

```typescript
public readonly cloud9: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#cloud9 | AwsProvider#cloud9}

---

##### `cloudcontrol`<sup>Optional</sup> <a name="cloudcontrol" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudcontrol"></a>

```typescript
public readonly cloudcontrol: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#cloudcontrol | AwsProvider#cloudcontrol}

---

##### `cloudcontrolapi`<sup>Optional</sup> <a name="cloudcontrolapi" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudcontrolapi"></a>

```typescript
public readonly cloudcontrolapi: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#cloudcontrolapi | AwsProvider#cloudcontrolapi}

---

##### `cloudformation`<sup>Optional</sup> <a name="cloudformation" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudformation"></a>

```typescript
public readonly cloudformation: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#cloudformation | AwsProvider#cloudformation}

---

##### `cloudfront`<sup>Optional</sup> <a name="cloudfront" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudfront"></a>

```typescript
public readonly cloudfront: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#cloudfront | AwsProvider#cloudfront}

---

##### `cloudfrontkeyvaluestore`<sup>Optional</sup> <a name="cloudfrontkeyvaluestore" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudfrontkeyvaluestore"></a>

```typescript
public readonly cloudfrontkeyvaluestore: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#cloudfrontkeyvaluestore | AwsProvider#cloudfrontkeyvaluestore}

---

##### `cloudhsm`<sup>Optional</sup> <a name="cloudhsm" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudhsm"></a>

```typescript
public readonly cloudhsm: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#cloudhsm | AwsProvider#cloudhsm}

---

##### `cloudhsmv2`<sup>Optional</sup> <a name="cloudhsmv2" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudhsmv2"></a>

```typescript
public readonly cloudhsmv2: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#cloudhsmv2 | AwsProvider#cloudhsmv2}

---

##### `cloudsearch`<sup>Optional</sup> <a name="cloudsearch" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudsearch"></a>

```typescript
public readonly cloudsearch: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#cloudsearch | AwsProvider#cloudsearch}

---

##### `cloudtrail`<sup>Optional</sup> <a name="cloudtrail" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudtrail"></a>

```typescript
public readonly cloudtrail: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#cloudtrail | AwsProvider#cloudtrail}

---

##### `cloudwatch`<sup>Optional</sup> <a name="cloudwatch" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudwatch"></a>

```typescript
public readonly cloudwatch: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#cloudwatch | AwsProvider#cloudwatch}

---

##### `cloudwatchevents`<sup>Optional</sup> <a name="cloudwatchevents" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudwatchevents"></a>

```typescript
public readonly cloudwatchevents: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#cloudwatchevents | AwsProvider#cloudwatchevents}

---

##### `cloudwatchevidently`<sup>Optional</sup> <a name="cloudwatchevidently" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudwatchevidently"></a>

```typescript
public readonly cloudwatchevidently: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#cloudwatchevidently | AwsProvider#cloudwatchevidently}

---

##### `cloudwatchlog`<sup>Optional</sup> <a name="cloudwatchlog" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudwatchlog"></a>

```typescript
public readonly cloudwatchlog: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#cloudwatchlog | AwsProvider#cloudwatchlog}

---

##### `cloudwatchlogs`<sup>Optional</sup> <a name="cloudwatchlogs" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudwatchlogs"></a>

```typescript
public readonly cloudwatchlogs: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#cloudwatchlogs | AwsProvider#cloudwatchlogs}

---

##### `cloudwatchobservabilityaccessmanager`<sup>Optional</sup> <a name="cloudwatchobservabilityaccessmanager" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudwatchobservabilityaccessmanager"></a>

```typescript
public readonly cloudwatchobservabilityaccessmanager: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#cloudwatchobservabilityaccessmanager | AwsProvider#cloudwatchobservabilityaccessmanager}

---

##### `cloudwatchomni`<sup>Optional</sup> <a name="cloudwatchomni" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudwatchomni"></a>

```typescript
public readonly cloudwatchomni: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#cloudwatchomni | AwsProvider#cloudwatchomni}

---

##### `cloudwatchrum`<sup>Optional</sup> <a name="cloudwatchrum" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudwatchrum"></a>

```typescript
public readonly cloudwatchrum: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#cloudwatchrum | AwsProvider#cloudwatchrum}

---

##### `codeartifact`<sup>Optional</sup> <a name="codeartifact" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.codeartifact"></a>

```typescript
public readonly codeartifact: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#codeartifact | AwsProvider#codeartifact}

---

##### `codebuild`<sup>Optional</sup> <a name="codebuild" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.codebuild"></a>

```typescript
public readonly codebuild: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#codebuild | AwsProvider#codebuild}

---

##### `codecatalyst`<sup>Optional</sup> <a name="codecatalyst" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.codecatalyst"></a>

```typescript
public readonly codecatalyst: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#codecatalyst | AwsProvider#codecatalyst}

---

##### `codecommit`<sup>Optional</sup> <a name="codecommit" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.codecommit"></a>

```typescript
public readonly codecommit: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#codecommit | AwsProvider#codecommit}

---

##### `codeconnections`<sup>Optional</sup> <a name="codeconnections" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.codeconnections"></a>

```typescript
public readonly codeconnections: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#codeconnections | AwsProvider#codeconnections}

---

##### `codedeploy`<sup>Optional</sup> <a name="codedeploy" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.codedeploy"></a>

```typescript
public readonly codedeploy: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#codedeploy | AwsProvider#codedeploy}

---

##### `codeguruprofiler`<sup>Optional</sup> <a name="codeguruprofiler" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.codeguruprofiler"></a>

```typescript
public readonly codeguruprofiler: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#codeguruprofiler | AwsProvider#codeguruprofiler}

---

##### `codegurureviewer`<sup>Optional</sup> <a name="codegurureviewer" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.codegurureviewer"></a>

```typescript
public readonly codegurureviewer: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#codegurureviewer | AwsProvider#codegurureviewer}

---

##### `codepipeline`<sup>Optional</sup> <a name="codepipeline" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.codepipeline"></a>

```typescript
public readonly codepipeline: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#codepipeline | AwsProvider#codepipeline}

---

##### `codestarconnections`<sup>Optional</sup> <a name="codestarconnections" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.codestarconnections"></a>

```typescript
public readonly codestarconnections: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#codestarconnections | AwsProvider#codestarconnections}

---

##### `codestarnotifications`<sup>Optional</sup> <a name="codestarnotifications" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.codestarnotifications"></a>

```typescript
public readonly codestarnotifications: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#codestarnotifications | AwsProvider#codestarnotifications}

---

##### `cognitoidentity`<sup>Optional</sup> <a name="cognitoidentity" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cognitoidentity"></a>

```typescript
public readonly cognitoidentity: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#cognitoidentity | AwsProvider#cognitoidentity}

---

##### `cognitoidentityprovider`<sup>Optional</sup> <a name="cognitoidentityprovider" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cognitoidentityprovider"></a>

```typescript
public readonly cognitoidentityprovider: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#cognitoidentityprovider | AwsProvider#cognitoidentityprovider}

---

##### `cognitoidp`<sup>Optional</sup> <a name="cognitoidp" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cognitoidp"></a>

```typescript
public readonly cognitoidp: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#cognitoidp | AwsProvider#cognitoidp}

---

##### `comprehend`<sup>Optional</sup> <a name="comprehend" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.comprehend"></a>

```typescript
public readonly comprehend: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#comprehend | AwsProvider#comprehend}

---

##### `computeoptimizer`<sup>Optional</sup> <a name="computeoptimizer" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.computeoptimizer"></a>

```typescript
public readonly computeoptimizer: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#computeoptimizer | AwsProvider#computeoptimizer}

---

##### `config`<sup>Optional</sup> <a name="config" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.config"></a>

```typescript
public readonly config: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#config | AwsProvider#config}

---

##### `configservice`<sup>Optional</sup> <a name="configservice" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.configservice"></a>

```typescript
public readonly configservice: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#configservice | AwsProvider#configservice}

---

##### `connect`<sup>Optional</sup> <a name="connect" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.connect"></a>

```typescript
public readonly connect: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#connect | AwsProvider#connect}

---

##### `connectcases`<sup>Optional</sup> <a name="connectcases" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.connectcases"></a>

```typescript
public readonly connectcases: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#connectcases | AwsProvider#connectcases}

---

##### `continuum`<sup>Optional</sup> <a name="continuum" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.continuum"></a>

```typescript
public readonly continuum: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#continuum | AwsProvider#continuum}

---

##### `controltower`<sup>Optional</sup> <a name="controltower" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.controltower"></a>

```typescript
public readonly controltower: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#controltower | AwsProvider#controltower}

---

##### `costandusagereportservice`<sup>Optional</sup> <a name="costandusagereportservice" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.costandusagereportservice"></a>

```typescript
public readonly costandusagereportservice: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#costandusagereportservice | AwsProvider#costandusagereportservice}

---

##### `costexplorer`<sup>Optional</sup> <a name="costexplorer" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.costexplorer"></a>

```typescript
public readonly costexplorer: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#costexplorer | AwsProvider#costexplorer}

---

##### `costoptimizationhub`<sup>Optional</sup> <a name="costoptimizationhub" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.costoptimizationhub"></a>

```typescript
public readonly costoptimizationhub: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#costoptimizationhub | AwsProvider#costoptimizationhub}

---

##### `cur`<sup>Optional</sup> <a name="cur" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cur"></a>

```typescript
public readonly cur: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#cur | AwsProvider#cur}

---

##### `customerprofiles`<sup>Optional</sup> <a name="customerprofiles" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.customerprofiles"></a>

```typescript
public readonly customerprofiles: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#customerprofiles | AwsProvider#customerprofiles}

---

##### `databasemigration`<sup>Optional</sup> <a name="databasemigration" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.databasemigration"></a>

```typescript
public readonly databasemigration: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#databasemigration | AwsProvider#databasemigration}

---

##### `databasemigrationservice`<sup>Optional</sup> <a name="databasemigrationservice" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.databasemigrationservice"></a>

```typescript
public readonly databasemigrationservice: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#databasemigrationservice | AwsProvider#databasemigrationservice}

---

##### `databrew`<sup>Optional</sup> <a name="databrew" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.databrew"></a>

```typescript
public readonly databrew: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#databrew | AwsProvider#databrew}

---

##### `dataexchange`<sup>Optional</sup> <a name="dataexchange" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.dataexchange"></a>

```typescript
public readonly dataexchange: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#dataexchange | AwsProvider#dataexchange}

---

##### `datapipeline`<sup>Optional</sup> <a name="datapipeline" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.datapipeline"></a>

```typescript
public readonly datapipeline: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#datapipeline | AwsProvider#datapipeline}

---

##### `datasync`<sup>Optional</sup> <a name="datasync" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.datasync"></a>

```typescript
public readonly datasync: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#datasync | AwsProvider#datasync}

---

##### `datazone`<sup>Optional</sup> <a name="datazone" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.datazone"></a>

```typescript
public readonly datazone: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#datazone | AwsProvider#datazone}

---

##### `dax`<sup>Optional</sup> <a name="dax" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.dax"></a>

```typescript
public readonly dax: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#dax | AwsProvider#dax}

---

##### `deploy`<sup>Optional</sup> <a name="deploy" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.deploy"></a>

```typescript
public readonly deploy: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#deploy | AwsProvider#deploy}

---

##### `detective`<sup>Optional</sup> <a name="detective" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.detective"></a>

```typescript
public readonly detective: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#detective | AwsProvider#detective}

---

##### `devicefarm`<sup>Optional</sup> <a name="devicefarm" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.devicefarm"></a>

```typescript
public readonly devicefarm: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#devicefarm | AwsProvider#devicefarm}

---

##### `devopsagent`<sup>Optional</sup> <a name="devopsagent" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.devopsagent"></a>

```typescript
public readonly devopsagent: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#devopsagent | AwsProvider#devopsagent}

---

##### `devopsguru`<sup>Optional</sup> <a name="devopsguru" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.devopsguru"></a>

```typescript
public readonly devopsguru: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#devopsguru | AwsProvider#devopsguru}

---

##### `directconnect`<sup>Optional</sup> <a name="directconnect" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.directconnect"></a>

```typescript
public readonly directconnect: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#directconnect | AwsProvider#directconnect}

---

##### `directoryservice`<sup>Optional</sup> <a name="directoryservice" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.directoryservice"></a>

```typescript
public readonly directoryservice: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#directoryservice | AwsProvider#directoryservice}

---

##### `directoryservicedata`<sup>Optional</sup> <a name="directoryservicedata" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.directoryservicedata"></a>

```typescript
public readonly directoryservicedata: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#directoryservicedata | AwsProvider#directoryservicedata}

---

##### `dlm`<sup>Optional</sup> <a name="dlm" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.dlm"></a>

```typescript
public readonly dlm: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#dlm | AwsProvider#dlm}

---

##### `dms`<sup>Optional</sup> <a name="dms" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.dms"></a>

```typescript
public readonly dms: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#dms | AwsProvider#dms}

---

##### `docdb`<sup>Optional</sup> <a name="docdb" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.docdb"></a>

```typescript
public readonly docdb: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#docdb | AwsProvider#docdb}

---

##### `docdbelastic`<sup>Optional</sup> <a name="docdbelastic" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.docdbelastic"></a>

```typescript
public readonly docdbelastic: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#docdbelastic | AwsProvider#docdbelastic}

---

##### `drs`<sup>Optional</sup> <a name="drs" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.drs"></a>

```typescript
public readonly drs: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#drs | AwsProvider#drs}

---

##### `ds`<sup>Optional</sup> <a name="ds" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ds"></a>

```typescript
public readonly ds: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#ds | AwsProvider#ds}

---

##### `dsql`<sup>Optional</sup> <a name="dsql" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.dsql"></a>

```typescript
public readonly dsql: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#dsql | AwsProvider#dsql}

---

##### `dynamodb`<sup>Optional</sup> <a name="dynamodb" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.dynamodb"></a>

```typescript
public readonly dynamodb: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#dynamodb | AwsProvider#dynamodb}

---

##### `ec2`<sup>Optional</sup> <a name="ec2" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ec2"></a>

```typescript
public readonly ec2: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#ec2 | AwsProvider#ec2}

---

##### `ecr`<sup>Optional</sup> <a name="ecr" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ecr"></a>

```typescript
public readonly ecr: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#ecr | AwsProvider#ecr}

---

##### `ecrpublic`<sup>Optional</sup> <a name="ecrpublic" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ecrpublic"></a>

```typescript
public readonly ecrpublic: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#ecrpublic | AwsProvider#ecrpublic}

---

##### `ecs`<sup>Optional</sup> <a name="ecs" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ecs"></a>

```typescript
public readonly ecs: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#ecs | AwsProvider#ecs}

---

##### `efs`<sup>Optional</sup> <a name="efs" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.efs"></a>

```typescript
public readonly efs: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#efs | AwsProvider#efs}

---

##### `eks`<sup>Optional</sup> <a name="eks" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.eks"></a>

```typescript
public readonly eks: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#eks | AwsProvider#eks}

---

##### `elasticache`<sup>Optional</sup> <a name="elasticache" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.elasticache"></a>

```typescript
public readonly elasticache: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#elasticache | AwsProvider#elasticache}

---

##### `elasticbeanstalk`<sup>Optional</sup> <a name="elasticbeanstalk" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.elasticbeanstalk"></a>

```typescript
public readonly elasticbeanstalk: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#elasticbeanstalk | AwsProvider#elasticbeanstalk}

---

##### `elasticloadbalancing`<sup>Optional</sup> <a name="elasticloadbalancing" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.elasticloadbalancing"></a>

```typescript
public readonly elasticloadbalancing: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#elasticloadbalancing | AwsProvider#elasticloadbalancing}

---

##### `elasticloadbalancingv2`<sup>Optional</sup> <a name="elasticloadbalancingv2" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.elasticloadbalancingv2"></a>

```typescript
public readonly elasticloadbalancingv2: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#elasticloadbalancingv2 | AwsProvider#elasticloadbalancingv2}

---

##### `elasticsearch`<sup>Optional</sup> <a name="elasticsearch" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.elasticsearch"></a>

```typescript
public readonly elasticsearch: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#elasticsearch | AwsProvider#elasticsearch}

---

##### `elasticsearchservice`<sup>Optional</sup> <a name="elasticsearchservice" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.elasticsearchservice"></a>

```typescript
public readonly elasticsearchservice: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#elasticsearchservice | AwsProvider#elasticsearchservice}

---

##### `elastictranscoder`<sup>Optional</sup> <a name="elastictranscoder" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.elastictranscoder"></a>

```typescript
public readonly elastictranscoder: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#elastictranscoder | AwsProvider#elastictranscoder}

---

##### `elb`<sup>Optional</sup> <a name="elb" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.elb"></a>

```typescript
public readonly elb: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#elb | AwsProvider#elb}

---

##### `elbv2`<sup>Optional</sup> <a name="elbv2" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.elbv2"></a>

```typescript
public readonly elbv2: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#elbv2 | AwsProvider#elbv2}

---

##### `emr`<sup>Optional</sup> <a name="emr" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.emr"></a>

```typescript
public readonly emr: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#emr | AwsProvider#emr}

---

##### `emrcontainers`<sup>Optional</sup> <a name="emrcontainers" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.emrcontainers"></a>

```typescript
public readonly emrcontainers: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#emrcontainers | AwsProvider#emrcontainers}

---

##### `emrserverless`<sup>Optional</sup> <a name="emrserverless" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.emrserverless"></a>

```typescript
public readonly emrserverless: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#emrserverless | AwsProvider#emrserverless}

---

##### `es`<sup>Optional</sup> <a name="es" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.es"></a>

```typescript
public readonly es: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#es | AwsProvider#es}

---

##### `eventbridge`<sup>Optional</sup> <a name="eventbridge" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.eventbridge"></a>

```typescript
public readonly eventbridge: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#eventbridge | AwsProvider#eventbridge}

---

##### `eventbridgev2`<sup>Optional</sup> <a name="eventbridgev2" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.eventbridgev2"></a>

```typescript
public readonly eventbridgev2: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#eventbridgev2 | AwsProvider#eventbridgev2}

---

##### `events`<sup>Optional</sup> <a name="events" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.events"></a>

```typescript
public readonly events: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#events | AwsProvider#events}

---

##### `evidently`<sup>Optional</sup> <a name="evidently" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.evidently"></a>

```typescript
public readonly evidently: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#evidently | AwsProvider#evidently}

---

##### `evs`<sup>Optional</sup> <a name="evs" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.evs"></a>

```typescript
public readonly evs: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#evs | AwsProvider#evs}

---

##### `finspace`<sup>Optional</sup> <a name="finspace" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.finspace"></a>

```typescript
public readonly finspace: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#finspace | AwsProvider#finspace}

---

##### `firehose`<sup>Optional</sup> <a name="firehose" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.firehose"></a>

```typescript
public readonly firehose: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#firehose | AwsProvider#firehose}

---

##### `fis`<sup>Optional</sup> <a name="fis" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.fis"></a>

```typescript
public readonly fis: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#fis | AwsProvider#fis}

---

##### `fms`<sup>Optional</sup> <a name="fms" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.fms"></a>

```typescript
public readonly fms: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#fms | AwsProvider#fms}

---

##### `fsx`<sup>Optional</sup> <a name="fsx" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.fsx"></a>

```typescript
public readonly fsx: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#fsx | AwsProvider#fsx}

---

##### `gamelift`<sup>Optional</sup> <a name="gamelift" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.gamelift"></a>

```typescript
public readonly gamelift: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#gamelift | AwsProvider#gamelift}

---

##### `glacier`<sup>Optional</sup> <a name="glacier" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.glacier"></a>

```typescript
public readonly glacier: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#glacier | AwsProvider#glacier}

---

##### `globalaccelerator`<sup>Optional</sup> <a name="globalaccelerator" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.globalaccelerator"></a>

```typescript
public readonly globalaccelerator: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#globalaccelerator | AwsProvider#globalaccelerator}

---

##### `glue`<sup>Optional</sup> <a name="glue" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.glue"></a>

```typescript
public readonly glue: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#glue | AwsProvider#glue}

---

##### `gluedatabrew`<sup>Optional</sup> <a name="gluedatabrew" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.gluedatabrew"></a>

```typescript
public readonly gluedatabrew: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#gluedatabrew | AwsProvider#gluedatabrew}

---

##### `grafana`<sup>Optional</sup> <a name="grafana" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.grafana"></a>

```typescript
public readonly grafana: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#grafana | AwsProvider#grafana}

---

##### `greengrass`<sup>Optional</sup> <a name="greengrass" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.greengrass"></a>

```typescript
public readonly greengrass: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#greengrass | AwsProvider#greengrass}

---

##### `groundstation`<sup>Optional</sup> <a name="groundstation" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.groundstation"></a>

```typescript
public readonly groundstation: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#groundstation | AwsProvider#groundstation}

---

##### `guardduty`<sup>Optional</sup> <a name="guardduty" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.guardduty"></a>

```typescript
public readonly guardduty: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#guardduty | AwsProvider#guardduty}

---

##### `healthlake`<sup>Optional</sup> <a name="healthlake" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.healthlake"></a>

```typescript
public readonly healthlake: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#healthlake | AwsProvider#healthlake}

---

##### `iam`<sup>Optional</sup> <a name="iam" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.iam"></a>

```typescript
public readonly iam: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#iam | AwsProvider#iam}

---

##### `identitystore`<sup>Optional</sup> <a name="identitystore" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.identitystore"></a>

```typescript
public readonly identitystore: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#identitystore | AwsProvider#identitystore}

---

##### `imagebuilder`<sup>Optional</sup> <a name="imagebuilder" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.imagebuilder"></a>

```typescript
public readonly imagebuilder: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#imagebuilder | AwsProvider#imagebuilder}

---

##### `inspector`<sup>Optional</sup> <a name="inspector" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.inspector"></a>

```typescript
public readonly inspector: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#inspector | AwsProvider#inspector}

---

##### `inspector2`<sup>Optional</sup> <a name="inspector2" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.inspector2"></a>

```typescript
public readonly inspector2: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#inspector2 | AwsProvider#inspector2}

---

##### `inspectorv2`<sup>Optional</sup> <a name="inspectorv2" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.inspectorv2"></a>

```typescript
public readonly inspectorv2: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#inspectorv2 | AwsProvider#inspectorv2}

---

##### `interconnect`<sup>Optional</sup> <a name="interconnect" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.interconnect"></a>

```typescript
public readonly interconnect: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#interconnect | AwsProvider#interconnect}

---

##### `internetmonitor`<sup>Optional</sup> <a name="internetmonitor" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.internetmonitor"></a>

```typescript
public readonly internetmonitor: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#internetmonitor | AwsProvider#internetmonitor}

---

##### `invoicing`<sup>Optional</sup> <a name="invoicing" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.invoicing"></a>

```typescript
public readonly invoicing: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#invoicing | AwsProvider#invoicing}

---

##### `iot`<sup>Optional</sup> <a name="iot" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.iot"></a>

```typescript
public readonly iot: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#iot | AwsProvider#iot}

---

##### `ivs`<sup>Optional</sup> <a name="ivs" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ivs"></a>

```typescript
public readonly ivs: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#ivs | AwsProvider#ivs}

---

##### `ivschat`<sup>Optional</sup> <a name="ivschat" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ivschat"></a>

```typescript
public readonly ivschat: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#ivschat | AwsProvider#ivschat}

---

##### `kafka`<sup>Optional</sup> <a name="kafka" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.kafka"></a>

```typescript
public readonly kafka: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#kafka | AwsProvider#kafka}

---

##### `kafkaconnect`<sup>Optional</sup> <a name="kafkaconnect" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.kafkaconnect"></a>

```typescript
public readonly kafkaconnect: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#kafkaconnect | AwsProvider#kafkaconnect}

---

##### `kendra`<sup>Optional</sup> <a name="kendra" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.kendra"></a>

```typescript
public readonly kendra: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#kendra | AwsProvider#kendra}

---

##### `keyspaces`<sup>Optional</sup> <a name="keyspaces" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.keyspaces"></a>

```typescript
public readonly keyspaces: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#keyspaces | AwsProvider#keyspaces}

---

##### `kinesis`<sup>Optional</sup> <a name="kinesis" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.kinesis"></a>

```typescript
public readonly kinesis: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#kinesis | AwsProvider#kinesis}

---

##### `kinesisanalytics`<sup>Optional</sup> <a name="kinesisanalytics" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.kinesisanalytics"></a>

```typescript
public readonly kinesisanalytics: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#kinesisanalytics | AwsProvider#kinesisanalytics}

---

##### `kinesisanalyticsv2`<sup>Optional</sup> <a name="kinesisanalyticsv2" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.kinesisanalyticsv2"></a>

```typescript
public readonly kinesisanalyticsv2: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#kinesisanalyticsv2 | AwsProvider#kinesisanalyticsv2}

---

##### `kinesisvideo`<sup>Optional</sup> <a name="kinesisvideo" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.kinesisvideo"></a>

```typescript
public readonly kinesisvideo: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#kinesisvideo | AwsProvider#kinesisvideo}

---

##### `kms`<sup>Optional</sup> <a name="kms" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.kms"></a>

```typescript
public readonly kms: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#kms | AwsProvider#kms}

---

##### `lakeformation`<sup>Optional</sup> <a name="lakeformation" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.lakeformation"></a>

```typescript
public readonly lakeformation: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#lakeformation | AwsProvider#lakeformation}

---

##### `lambda`<sup>Optional</sup> <a name="lambda" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.lambda"></a>

```typescript
public readonly lambda: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#lambda | AwsProvider#lambda}

---

##### `lambdacore`<sup>Optional</sup> <a name="lambdacore" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.lambdacore"></a>

```typescript
public readonly lambdacore: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#lambdacore | AwsProvider#lambdacore}

---

##### `lambdamicrovms`<sup>Optional</sup> <a name="lambdamicrovms" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.lambdamicrovms"></a>

```typescript
public readonly lambdamicrovms: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#lambdamicrovms | AwsProvider#lambdamicrovms}

---

##### `lambdaweb`<sup>Optional</sup> <a name="lambdaweb" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.lambdaweb"></a>

```typescript
public readonly lambdaweb: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#lambdaweb | AwsProvider#lambdaweb}

---

##### `launchwizard`<sup>Optional</sup> <a name="launchwizard" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.launchwizard"></a>

```typescript
public readonly launchwizard: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#launchwizard | AwsProvider#launchwizard}

---

##### `lex`<sup>Optional</sup> <a name="lex" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.lex"></a>

```typescript
public readonly lex: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#lex | AwsProvider#lex}

---

##### `lexmodelbuilding`<sup>Optional</sup> <a name="lexmodelbuilding" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.lexmodelbuilding"></a>

```typescript
public readonly lexmodelbuilding: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#lexmodelbuilding | AwsProvider#lexmodelbuilding}

---

##### `lexmodelbuildingservice`<sup>Optional</sup> <a name="lexmodelbuildingservice" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.lexmodelbuildingservice"></a>

```typescript
public readonly lexmodelbuildingservice: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#lexmodelbuildingservice | AwsProvider#lexmodelbuildingservice}

---

##### `lexmodels`<sup>Optional</sup> <a name="lexmodels" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.lexmodels"></a>

```typescript
public readonly lexmodels: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#lexmodels | AwsProvider#lexmodels}

---

##### `lexmodelsv2`<sup>Optional</sup> <a name="lexmodelsv2" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.lexmodelsv2"></a>

```typescript
public readonly lexmodelsv2: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#lexmodelsv2 | AwsProvider#lexmodelsv2}

---

##### `lexv2Models`<sup>Optional</sup> <a name="lexv2Models" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.lexv2Models"></a>

```typescript
public readonly lexv2Models: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#lexv2models | AwsProvider#lexv2models}

---

##### `licensemanager`<sup>Optional</sup> <a name="licensemanager" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.licensemanager"></a>

```typescript
public readonly licensemanager: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#licensemanager | AwsProvider#licensemanager}

---

##### `lightsail`<sup>Optional</sup> <a name="lightsail" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.lightsail"></a>

```typescript
public readonly lightsail: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#lightsail | AwsProvider#lightsail}

---

##### `location`<sup>Optional</sup> <a name="location" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.location"></a>

```typescript
public readonly location: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#location | AwsProvider#location}

---

##### `locationservice`<sup>Optional</sup> <a name="locationservice" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.locationservice"></a>

```typescript
public readonly locationservice: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#locationservice | AwsProvider#locationservice}

---

##### `logs`<sup>Optional</sup> <a name="logs" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.logs"></a>

```typescript
public readonly logs: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#logs | AwsProvider#logs}

---

##### `m2`<sup>Optional</sup> <a name="m2" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.m2"></a>

```typescript
public readonly m2: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#m2 | AwsProvider#m2}

---

##### `macie2`<sup>Optional</sup> <a name="macie2" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.macie2"></a>

```typescript
public readonly macie2: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#macie2 | AwsProvider#macie2}

---

##### `mailmanager`<sup>Optional</sup> <a name="mailmanager" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.mailmanager"></a>

```typescript
public readonly mailmanager: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#mailmanager | AwsProvider#mailmanager}

---

##### `managedgrafana`<sup>Optional</sup> <a name="managedgrafana" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.managedgrafana"></a>

```typescript
public readonly managedgrafana: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#managedgrafana | AwsProvider#managedgrafana}

---

##### `mediaconnect`<sup>Optional</sup> <a name="mediaconnect" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.mediaconnect"></a>

```typescript
public readonly mediaconnect: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#mediaconnect | AwsProvider#mediaconnect}

---

##### `mediaconvert`<sup>Optional</sup> <a name="mediaconvert" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.mediaconvert"></a>

```typescript
public readonly mediaconvert: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#mediaconvert | AwsProvider#mediaconvert}

---

##### `medialive`<sup>Optional</sup> <a name="medialive" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.medialive"></a>

```typescript
public readonly medialive: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#medialive | AwsProvider#medialive}

---

##### `mediapackage`<sup>Optional</sup> <a name="mediapackage" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.mediapackage"></a>

```typescript
public readonly mediapackage: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#mediapackage | AwsProvider#mediapackage}

---

##### `mediapackagev2`<sup>Optional</sup> <a name="mediapackagev2" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.mediapackagev2"></a>

```typescript
public readonly mediapackagev2: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#mediapackagev2 | AwsProvider#mediapackagev2}

---

##### `mediapackagevod`<sup>Optional</sup> <a name="mediapackagevod" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.mediapackagevod"></a>

```typescript
public readonly mediapackagevod: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#mediapackagevod | AwsProvider#mediapackagevod}

---

##### `mediastore`<sup>Optional</sup> <a name="mediastore" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.mediastore"></a>

```typescript
public readonly mediastore: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#mediastore | AwsProvider#mediastore}

---

##### `memorydb`<sup>Optional</sup> <a name="memorydb" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.memorydb"></a>

```typescript
public readonly memorydb: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#memorydb | AwsProvider#memorydb}

---

##### `mgn`<sup>Optional</sup> <a name="mgn" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.mgn"></a>

```typescript
public readonly mgn: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#mgn | AwsProvider#mgn}

---

##### `mpa`<sup>Optional</sup> <a name="mpa" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.mpa"></a>

```typescript
public readonly mpa: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#mpa | AwsProvider#mpa}

---

##### `mq`<sup>Optional</sup> <a name="mq" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.mq"></a>

```typescript
public readonly mq: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#mq | AwsProvider#mq}

---

##### `msk`<sup>Optional</sup> <a name="msk" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.msk"></a>

```typescript
public readonly msk: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#msk | AwsProvider#msk}

---

##### `mwaa`<sup>Optional</sup> <a name="mwaa" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.mwaa"></a>

```typescript
public readonly mwaa: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#mwaa | AwsProvider#mwaa}

---

##### `mwaaserverless`<sup>Optional</sup> <a name="mwaaserverless" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.mwaaserverless"></a>

```typescript
public readonly mwaaserverless: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#mwaaserverless | AwsProvider#mwaaserverless}

---

##### `neptune`<sup>Optional</sup> <a name="neptune" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.neptune"></a>

```typescript
public readonly neptune: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#neptune | AwsProvider#neptune}

---

##### `neptunegraph`<sup>Optional</sup> <a name="neptunegraph" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.neptunegraph"></a>

```typescript
public readonly neptunegraph: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#neptunegraph | AwsProvider#neptunegraph}

---

##### `networkfirewall`<sup>Optional</sup> <a name="networkfirewall" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.networkfirewall"></a>

```typescript
public readonly networkfirewall: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#networkfirewall | AwsProvider#networkfirewall}

---

##### `networkflowmonitor`<sup>Optional</sup> <a name="networkflowmonitor" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.networkflowmonitor"></a>

```typescript
public readonly networkflowmonitor: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#networkflowmonitor | AwsProvider#networkflowmonitor}

---

##### `networkmanager`<sup>Optional</sup> <a name="networkmanager" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.networkmanager"></a>

```typescript
public readonly networkmanager: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#networkmanager | AwsProvider#networkmanager}

---

##### `networkmonitor`<sup>Optional</sup> <a name="networkmonitor" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.networkmonitor"></a>

```typescript
public readonly networkmonitor: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#networkmonitor | AwsProvider#networkmonitor}

---

##### `networksecuritymanager`<sup>Optional</sup> <a name="networksecuritymanager" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.networksecuritymanager"></a>

```typescript
public readonly networksecuritymanager: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#networksecuritymanager | AwsProvider#networksecuritymanager}

---

##### `notifications`<sup>Optional</sup> <a name="notifications" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.notifications"></a>

```typescript
public readonly notifications: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#notifications | AwsProvider#notifications}

---

##### `notificationscontacts`<sup>Optional</sup> <a name="notificationscontacts" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.notificationscontacts"></a>

```typescript
public readonly notificationscontacts: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#notificationscontacts | AwsProvider#notificationscontacts}

---

##### `oam`<sup>Optional</sup> <a name="oam" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.oam"></a>

```typescript
public readonly oam: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#oam | AwsProvider#oam}

---

##### `observabilityadmin`<sup>Optional</sup> <a name="observabilityadmin" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.observabilityadmin"></a>

```typescript
public readonly observabilityadmin: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#observabilityadmin | AwsProvider#observabilityadmin}

---

##### `odb`<sup>Optional</sup> <a name="odb" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.odb"></a>

```typescript
public readonly odb: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#odb | AwsProvider#odb}

---

##### `opensearch`<sup>Optional</sup> <a name="opensearch" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.opensearch"></a>

```typescript
public readonly opensearch: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#opensearch | AwsProvider#opensearch}

---

##### `opensearchingestion`<sup>Optional</sup> <a name="opensearchingestion" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.opensearchingestion"></a>

```typescript
public readonly opensearchingestion: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#opensearchingestion | AwsProvider#opensearchingestion}

---

##### `opensearchserverless`<sup>Optional</sup> <a name="opensearchserverless" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.opensearchserverless"></a>

```typescript
public readonly opensearchserverless: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#opensearchserverless | AwsProvider#opensearchserverless}

---

##### `opensearchservice`<sup>Optional</sup> <a name="opensearchservice" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.opensearchservice"></a>

```typescript
public readonly opensearchservice: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#opensearchservice | AwsProvider#opensearchservice}

---

##### `organizations`<sup>Optional</sup> <a name="organizations" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.organizations"></a>

```typescript
public readonly organizations: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#organizations | AwsProvider#organizations}

---

##### `osis`<sup>Optional</sup> <a name="osis" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.osis"></a>

```typescript
public readonly osis: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#osis | AwsProvider#osis}

---

##### `outposts`<sup>Optional</sup> <a name="outposts" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.outposts"></a>

```typescript
public readonly outposts: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#outposts | AwsProvider#outposts}

---

##### `paymentcryptography`<sup>Optional</sup> <a name="paymentcryptography" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.paymentcryptography"></a>

```typescript
public readonly paymentcryptography: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#paymentcryptography | AwsProvider#paymentcryptography}

---

##### `pcaconnectorad`<sup>Optional</sup> <a name="pcaconnectorad" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.pcaconnectorad"></a>

```typescript
public readonly pcaconnectorad: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#pcaconnectorad | AwsProvider#pcaconnectorad}

---

##### `pcs`<sup>Optional</sup> <a name="pcs" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.pcs"></a>

```typescript
public readonly pcs: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#pcs | AwsProvider#pcs}

---

##### `pinpoint`<sup>Optional</sup> <a name="pinpoint" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.pinpoint"></a>

```typescript
public readonly pinpoint: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#pinpoint | AwsProvider#pinpoint}

---

##### `pinpointsmsvoicev2`<sup>Optional</sup> <a name="pinpointsmsvoicev2" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.pinpointsmsvoicev2"></a>

```typescript
public readonly pinpointsmsvoicev2: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#pinpointsmsvoicev2 | AwsProvider#pinpointsmsvoicev2}

---

##### `pipes`<sup>Optional</sup> <a name="pipes" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.pipes"></a>

```typescript
public readonly pipes: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#pipes | AwsProvider#pipes}

---

##### `polly`<sup>Optional</sup> <a name="polly" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.polly"></a>

```typescript
public readonly polly: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#polly | AwsProvider#polly}

---

##### `pricing`<sup>Optional</sup> <a name="pricing" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.pricing"></a>

```typescript
public readonly pricing: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#pricing | AwsProvider#pricing}

---

##### `pricingplanmanager`<sup>Optional</sup> <a name="pricingplanmanager" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.pricingplanmanager"></a>

```typescript
public readonly pricingplanmanager: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#pricingplanmanager | AwsProvider#pricingplanmanager}

---

##### `prometheus`<sup>Optional</sup> <a name="prometheus" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.prometheus"></a>

```typescript
public readonly prometheus: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#prometheus | AwsProvider#prometheus}

---

##### `prometheusservice`<sup>Optional</sup> <a name="prometheusservice" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.prometheusservice"></a>

```typescript
public readonly prometheusservice: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#prometheusservice | AwsProvider#prometheusservice}

---

##### `qbusiness`<sup>Optional</sup> <a name="qbusiness" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.qbusiness"></a>

```typescript
public readonly qbusiness: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#qbusiness | AwsProvider#qbusiness}

---

##### `qldb`<sup>Optional</sup> <a name="qldb" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.qldb"></a>

```typescript
public readonly qldb: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#qldb | AwsProvider#qldb}

---

##### `quicksight`<sup>Optional</sup> <a name="quicksight" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.quicksight"></a>

```typescript
public readonly quicksight: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#quicksight | AwsProvider#quicksight}

---

##### `ram`<sup>Optional</sup> <a name="ram" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ram"></a>

```typescript
public readonly ram: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#ram | AwsProvider#ram}

---

##### `rbin`<sup>Optional</sup> <a name="rbin" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.rbin"></a>

```typescript
public readonly rbin: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#rbin | AwsProvider#rbin}

---

##### `rds`<sup>Optional</sup> <a name="rds" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.rds"></a>

```typescript
public readonly rds: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#rds | AwsProvider#rds}

---

##### `rdsdata`<sup>Optional</sup> <a name="rdsdata" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.rdsdata"></a>

```typescript
public readonly rdsdata: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#rdsdata | AwsProvider#rdsdata}

---

##### `rdsdataservice`<sup>Optional</sup> <a name="rdsdataservice" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.rdsdataservice"></a>

```typescript
public readonly rdsdataservice: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#rdsdataservice | AwsProvider#rdsdataservice}

---

##### `recyclebin`<sup>Optional</sup> <a name="recyclebin" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.recyclebin"></a>

```typescript
public readonly recyclebin: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#recyclebin | AwsProvider#recyclebin}

---

##### `redshift`<sup>Optional</sup> <a name="redshift" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.redshift"></a>

```typescript
public readonly redshift: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#redshift | AwsProvider#redshift}

---

##### `redshiftdata`<sup>Optional</sup> <a name="redshiftdata" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.redshiftdata"></a>

```typescript
public readonly redshiftdata: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#redshiftdata | AwsProvider#redshiftdata}

---

##### `redshiftdataapiservice`<sup>Optional</sup> <a name="redshiftdataapiservice" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.redshiftdataapiservice"></a>

```typescript
public readonly redshiftdataapiservice: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#redshiftdataapiservice | AwsProvider#redshiftdataapiservice}

---

##### `redshiftserverless`<sup>Optional</sup> <a name="redshiftserverless" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.redshiftserverless"></a>

```typescript
public readonly redshiftserverless: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#redshiftserverless | AwsProvider#redshiftserverless}

---

##### `rekognition`<sup>Optional</sup> <a name="rekognition" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.rekognition"></a>

```typescript
public readonly rekognition: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#rekognition | AwsProvider#rekognition}

---

##### `resiliencehub`<sup>Optional</sup> <a name="resiliencehub" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.resiliencehub"></a>

```typescript
public readonly resiliencehub: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#resiliencehub | AwsProvider#resiliencehub}

---

##### `resiliencehubv2`<sup>Optional</sup> <a name="resiliencehubv2" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.resiliencehubv2"></a>

```typescript
public readonly resiliencehubv2: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#resiliencehubv2 | AwsProvider#resiliencehubv2}

---

##### `resourceexplorer2`<sup>Optional</sup> <a name="resourceexplorer2" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.resourceexplorer2"></a>

```typescript
public readonly resourceexplorer2: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#resourceexplorer2 | AwsProvider#resourceexplorer2}

---

##### `resourcegroups`<sup>Optional</sup> <a name="resourcegroups" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.resourcegroups"></a>

```typescript
public readonly resourcegroups: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#resourcegroups | AwsProvider#resourcegroups}

---

##### `resourcegroupstagging`<sup>Optional</sup> <a name="resourcegroupstagging" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.resourcegroupstagging"></a>

```typescript
public readonly resourcegroupstagging: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#resourcegroupstagging | AwsProvider#resourcegroupstagging}

---

##### `resourcegroupstaggingapi`<sup>Optional</sup> <a name="resourcegroupstaggingapi" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.resourcegroupstaggingapi"></a>

```typescript
public readonly resourcegroupstaggingapi: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#resourcegroupstaggingapi | AwsProvider#resourcegroupstaggingapi}

---

##### `rolesanywhere`<sup>Optional</sup> <a name="rolesanywhere" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.rolesanywhere"></a>

```typescript
public readonly rolesanywhere: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#rolesanywhere | AwsProvider#rolesanywhere}

---

##### `route53`<sup>Optional</sup> <a name="route53" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.route53"></a>

```typescript
public readonly route53: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#route53 | AwsProvider#route53}

---

##### `route53Domains`<sup>Optional</sup> <a name="route53Domains" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.route53Domains"></a>

```typescript
public readonly route53Domains: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#route53domains | AwsProvider#route53domains}

---

##### `route53Profiles`<sup>Optional</sup> <a name="route53Profiles" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.route53Profiles"></a>

```typescript
public readonly route53Profiles: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#route53profiles | AwsProvider#route53profiles}

---

##### `route53Recoverycontrolconfig`<sup>Optional</sup> <a name="route53Recoverycontrolconfig" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.route53Recoverycontrolconfig"></a>

```typescript
public readonly route53Recoverycontrolconfig: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#route53recoverycontrolconfig | AwsProvider#route53recoverycontrolconfig}

---

##### `route53Recoveryreadiness`<sup>Optional</sup> <a name="route53Recoveryreadiness" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.route53Recoveryreadiness"></a>

```typescript
public readonly route53Recoveryreadiness: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#route53recoveryreadiness | AwsProvider#route53recoveryreadiness}

---

##### `route53Resolver`<sup>Optional</sup> <a name="route53Resolver" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.route53Resolver"></a>

```typescript
public readonly route53Resolver: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#route53resolver | AwsProvider#route53resolver}

---

##### `rum`<sup>Optional</sup> <a name="rum" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.rum"></a>

```typescript
public readonly rum: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#rum | AwsProvider#rum}

---

##### `s3`<sup>Optional</sup> <a name="s3" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.s3"></a>

```typescript
public readonly s3: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#s3 | AwsProvider#s3}

---

##### `s3Api`<sup>Optional</sup> <a name="s3Api" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.s3Api"></a>

```typescript
public readonly s3Api: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#s3api | AwsProvider#s3api}

---

##### `s3Control`<sup>Optional</sup> <a name="s3Control" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.s3Control"></a>

```typescript
public readonly s3Control: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#s3control | AwsProvider#s3control}

---

##### `s3Files`<sup>Optional</sup> <a name="s3Files" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.s3Files"></a>

```typescript
public readonly s3Files: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#s3files | AwsProvider#s3files}

---

##### `s3Outposts`<sup>Optional</sup> <a name="s3Outposts" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.s3Outposts"></a>

```typescript
public readonly s3Outposts: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#s3outposts | AwsProvider#s3outposts}

---

##### `s3Tables`<sup>Optional</sup> <a name="s3Tables" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.s3Tables"></a>

```typescript
public readonly s3Tables: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#s3tables | AwsProvider#s3tables}

---

##### `s3Vectors`<sup>Optional</sup> <a name="s3Vectors" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.s3Vectors"></a>

```typescript
public readonly s3Vectors: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#s3vectors | AwsProvider#s3vectors}

---

##### `sagemaker`<sup>Optional</sup> <a name="sagemaker" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.sagemaker"></a>

```typescript
public readonly sagemaker: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#sagemaker | AwsProvider#sagemaker}

---

##### `savingsplans`<sup>Optional</sup> <a name="savingsplans" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.savingsplans"></a>

```typescript
public readonly savingsplans: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#savingsplans | AwsProvider#savingsplans}

---

##### `scheduler`<sup>Optional</sup> <a name="scheduler" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.scheduler"></a>

```typescript
public readonly scheduler: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#scheduler | AwsProvider#scheduler}

---

##### `schemas`<sup>Optional</sup> <a name="schemas" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.schemas"></a>

```typescript
public readonly schemas: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#schemas | AwsProvider#schemas}

---

##### `secretsmanager`<sup>Optional</sup> <a name="secretsmanager" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.secretsmanager"></a>

```typescript
public readonly secretsmanager: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#secretsmanager | AwsProvider#secretsmanager}

---

##### `securityhub`<sup>Optional</sup> <a name="securityhub" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.securityhub"></a>

```typescript
public readonly securityhub: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#securityhub | AwsProvider#securityhub}

---

##### `securityir`<sup>Optional</sup> <a name="securityir" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.securityir"></a>

```typescript
public readonly securityir: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#securityir | AwsProvider#securityir}

---

##### `securitylake`<sup>Optional</sup> <a name="securitylake" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.securitylake"></a>

```typescript
public readonly securitylake: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#securitylake | AwsProvider#securitylake}

---

##### `serverlessapplicationrepository`<sup>Optional</sup> <a name="serverlessapplicationrepository" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.serverlessapplicationrepository"></a>

```typescript
public readonly serverlessapplicationrepository: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#serverlessapplicationrepository | AwsProvider#serverlessapplicationrepository}

---

##### `serverlessapprepo`<sup>Optional</sup> <a name="serverlessapprepo" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.serverlessapprepo"></a>

```typescript
public readonly serverlessapprepo: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#serverlessapprepo | AwsProvider#serverlessapprepo}

---

##### `serverlessrepo`<sup>Optional</sup> <a name="serverlessrepo" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.serverlessrepo"></a>

```typescript
public readonly serverlessrepo: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#serverlessrepo | AwsProvider#serverlessrepo}

---

##### `servicecatalog`<sup>Optional</sup> <a name="servicecatalog" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.servicecatalog"></a>

```typescript
public readonly servicecatalog: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#servicecatalog | AwsProvider#servicecatalog}

---

##### `servicecatalogappregistry`<sup>Optional</sup> <a name="servicecatalogappregistry" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.servicecatalogappregistry"></a>

```typescript
public readonly servicecatalogappregistry: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#servicecatalogappregistry | AwsProvider#servicecatalogappregistry}

---

##### `servicediscovery`<sup>Optional</sup> <a name="servicediscovery" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.servicediscovery"></a>

```typescript
public readonly servicediscovery: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#servicediscovery | AwsProvider#servicediscovery}

---

##### `servicequotas`<sup>Optional</sup> <a name="servicequotas" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.servicequotas"></a>

```typescript
public readonly servicequotas: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#servicequotas | AwsProvider#servicequotas}

---

##### `ses`<sup>Optional</sup> <a name="ses" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ses"></a>

```typescript
public readonly ses: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#ses | AwsProvider#ses}

---

##### `sesv2`<sup>Optional</sup> <a name="sesv2" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.sesv2"></a>

```typescript
public readonly sesv2: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#sesv2 | AwsProvider#sesv2}

---

##### `sfn`<sup>Optional</sup> <a name="sfn" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.sfn"></a>

```typescript
public readonly sfn: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#sfn | AwsProvider#sfn}

---

##### `shield`<sup>Optional</sup> <a name="shield" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.shield"></a>

```typescript
public readonly shield: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#shield | AwsProvider#shield}

---

##### `signer`<sup>Optional</sup> <a name="signer" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.signer"></a>

```typescript
public readonly signer: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#signer | AwsProvider#signer}

---

##### `sns`<sup>Optional</sup> <a name="sns" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.sns"></a>

```typescript
public readonly sns: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#sns | AwsProvider#sns}

---

##### `sqs`<sup>Optional</sup> <a name="sqs" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.sqs"></a>

```typescript
public readonly sqs: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#sqs | AwsProvider#sqs}

---

##### `ssm`<sup>Optional</sup> <a name="ssm" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ssm"></a>

```typescript
public readonly ssm: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#ssm | AwsProvider#ssm}

---

##### `ssmcontacts`<sup>Optional</sup> <a name="ssmcontacts" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ssmcontacts"></a>

```typescript
public readonly ssmcontacts: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#ssmcontacts | AwsProvider#ssmcontacts}

---

##### `ssmincidents`<sup>Optional</sup> <a name="ssmincidents" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ssmincidents"></a>

```typescript
public readonly ssmincidents: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#ssmincidents | AwsProvider#ssmincidents}

---

##### `ssmquicksetup`<sup>Optional</sup> <a name="ssmquicksetup" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ssmquicksetup"></a>

```typescript
public readonly ssmquicksetup: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#ssmquicksetup | AwsProvider#ssmquicksetup}

---

##### `ssmsap`<sup>Optional</sup> <a name="ssmsap" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ssmsap"></a>

```typescript
public readonly ssmsap: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#ssmsap | AwsProvider#ssmsap}

---

##### `sso`<sup>Optional</sup> <a name="sso" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.sso"></a>

```typescript
public readonly sso: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#sso | AwsProvider#sso}

---

##### `ssoadmin`<sup>Optional</sup> <a name="ssoadmin" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ssoadmin"></a>

```typescript
public readonly ssoadmin: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#ssoadmin | AwsProvider#ssoadmin}

---

##### `stepfunctions`<sup>Optional</sup> <a name="stepfunctions" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.stepfunctions"></a>

```typescript
public readonly stepfunctions: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#stepfunctions | AwsProvider#stepfunctions}

---

##### `storagegateway`<sup>Optional</sup> <a name="storagegateway" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.storagegateway"></a>

```typescript
public readonly storagegateway: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#storagegateway | AwsProvider#storagegateway}

---

##### `sts`<sup>Optional</sup> <a name="sts" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.sts"></a>

```typescript
public readonly sts: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#sts | AwsProvider#sts}

---

##### `swf`<sup>Optional</sup> <a name="swf" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.swf"></a>

```typescript
public readonly swf: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#swf | AwsProvider#swf}

---

##### `synthetics`<sup>Optional</sup> <a name="synthetics" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.synthetics"></a>

```typescript
public readonly synthetics: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#synthetics | AwsProvider#synthetics}

---

##### `taxsettings`<sup>Optional</sup> <a name="taxsettings" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.taxsettings"></a>

```typescript
public readonly taxsettings: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#taxsettings | AwsProvider#taxsettings}

---

##### `timestreaminfluxdb`<sup>Optional</sup> <a name="timestreaminfluxdb" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.timestreaminfluxdb"></a>

```typescript
public readonly timestreaminfluxdb: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#timestreaminfluxdb | AwsProvider#timestreaminfluxdb}

---

##### `timestreamquery`<sup>Optional</sup> <a name="timestreamquery" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.timestreamquery"></a>

```typescript
public readonly timestreamquery: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#timestreamquery | AwsProvider#timestreamquery}

---

##### `timestreamwrite`<sup>Optional</sup> <a name="timestreamwrite" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.timestreamwrite"></a>

```typescript
public readonly timestreamwrite: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#timestreamwrite | AwsProvider#timestreamwrite}

---

##### `transcribe`<sup>Optional</sup> <a name="transcribe" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.transcribe"></a>

```typescript
public readonly transcribe: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#transcribe | AwsProvider#transcribe}

---

##### `transcribeservice`<sup>Optional</sup> <a name="transcribeservice" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.transcribeservice"></a>

```typescript
public readonly transcribeservice: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#transcribeservice | AwsProvider#transcribeservice}

---

##### `transfer`<sup>Optional</sup> <a name="transfer" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.transfer"></a>

```typescript
public readonly transfer: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#transfer | AwsProvider#transfer}

---

##### `uxc`<sup>Optional</sup> <a name="uxc" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.uxc"></a>

```typescript
public readonly uxc: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#uxc | AwsProvider#uxc}

---

##### `verifiedpermissions`<sup>Optional</sup> <a name="verifiedpermissions" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.verifiedpermissions"></a>

```typescript
public readonly verifiedpermissions: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#verifiedpermissions | AwsProvider#verifiedpermissions}

---

##### `vpclattice`<sup>Optional</sup> <a name="vpclattice" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.vpclattice"></a>

```typescript
public readonly vpclattice: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#vpclattice | AwsProvider#vpclattice}

---

##### `waf`<sup>Optional</sup> <a name="waf" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.waf"></a>

```typescript
public readonly waf: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#waf | AwsProvider#waf}

---

##### `wafregional`<sup>Optional</sup> <a name="wafregional" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.wafregional"></a>

```typescript
public readonly wafregional: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#wafregional | AwsProvider#wafregional}

---

##### `wafv2`<sup>Optional</sup> <a name="wafv2" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.wafv2"></a>

```typescript
public readonly wafv2: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#wafv2 | AwsProvider#wafv2}

---

##### `wellarchitected`<sup>Optional</sup> <a name="wellarchitected" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.wellarchitected"></a>

```typescript
public readonly wellarchitected: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#wellarchitected | AwsProvider#wellarchitected}

---

##### `workmail`<sup>Optional</sup> <a name="workmail" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.workmail"></a>

```typescript
public readonly workmail: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#workmail | AwsProvider#workmail}

---

##### `workspaces`<sup>Optional</sup> <a name="workspaces" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.workspaces"></a>

```typescript
public readonly workspaces: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#workspaces | AwsProvider#workspaces}

---

##### `workspacesweb`<sup>Optional</sup> <a name="workspacesweb" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.workspacesweb"></a>

```typescript
public readonly workspacesweb: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#workspacesweb | AwsProvider#workspacesweb}

---

##### `xray`<sup>Optional</sup> <a name="xray" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.xray"></a>

```typescript
public readonly xray: string;
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#xray | AwsProvider#xray}

---

### AwsProviderIgnoreTags <a name="AwsProviderIgnoreTags" id="@cdktn/provider-aws.provider.AwsProviderIgnoreTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.provider.AwsProviderIgnoreTags.Initializer"></a>

```typescript
import { provider } from '@cdktn/provider-aws'

const awsProviderIgnoreTags: provider.AwsProviderIgnoreTags = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderIgnoreTags.property.keyPrefixes">keyPrefixes</a></code> | <code>string[]</code> | Resource tag key prefixes to ignore across all resources. Can also be configured with the TF_AWS_IGNORE_TAGS_KEY_PREFIXES environment variable. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderIgnoreTags.property.keys">keys</a></code> | <code>string[]</code> | Resource tag keys to ignore across all resources. Can also be configured with the TF_AWS_IGNORE_TAGS_KEYS environment variable. |

---

##### `keyPrefixes`<sup>Optional</sup> <a name="keyPrefixes" id="@cdktn/provider-aws.provider.AwsProviderIgnoreTags.property.keyPrefixes"></a>

```typescript
public readonly keyPrefixes: string[];
```

- *Type:* string[]

Resource tag key prefixes to ignore across all resources. Can also be configured with the TF_AWS_IGNORE_TAGS_KEY_PREFIXES environment variable.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#key_prefixes | AwsProvider#key_prefixes}

---

##### `keys`<sup>Optional</sup> <a name="keys" id="@cdktn/provider-aws.provider.AwsProviderIgnoreTags.property.keys"></a>

```typescript
public readonly keys: string[];
```

- *Type:* string[]

Resource tag keys to ignore across all resources. Can also be configured with the TF_AWS_IGNORE_TAGS_KEYS environment variable.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#keys | AwsProvider#keys}

---



